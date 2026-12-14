#!/usr/bin/env node
// Converts the published WordPress posts of bluepilot.dev into Markdown pages for this site.
//
// Usage:  node tools/wp-convert/convert.mjs <export dir>
//   <export dir> holds the WordPress export: bluepilot.WordPress.*.xml, posts.json, media.json.
//   The export contains private data (email addresses): keep it OUTSIDE this repo.
//
// What it does:
//   - one Markdown file per published post, in the section chosen in categories.csv (see articles.mjs)
//   - downloads each image's full-size original into src/assets/articles/<slug>/ (skipped if already there),
//     with alt text from alt-text.json
//   - rewrites links to old bluepilot.dev posts into links to their new pages
//   - writes redirect-map.csv (old URL → new URL)
//
// Re-running it regenerates every file it wrote last time (listed in generated.json) and deletes the ones it no
// longer writes. Hand edits to a generated article are lost on a re-run: once articles are edited in the repo, stop
// using this tool for them.

import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import YAML from 'yaml';
import { articles, categories, authors, imageReplacements } from './articles.mjs';

const exportDir = process.argv[2];
if (!exportDir) {
	console.error('usage: node tools/wp-convert/convert.mjs <WordPress export dir>');
	process.exit(1);
}
const toolDir = import.meta.dirname;
const repo = path.resolve(toolDir, '../..');
const docsDir = path.join(repo, 'src/content/docs');
const assetsDir = path.join(repo, 'src/assets/articles');
const SITE = 'https://docs.bluepilot.dev';
const OLD_HOSTS = new Set(['bluepilot.dev', 'www.bluepilot.dev']);

const warnings = [];
const warn = (msg) => warnings.push(msg);

// ---------- inputs ----------

const xmlFile = fs.readdirSync(exportDir).find((f) => /^bluepilot\.WordPress\..*\.xml$/.test(f));
if (!xmlFile) throw new Error(`no bluepilot.WordPress.*.xml in ${exportDir}`);
const wxr = new XMLParser({
	ignoreAttributes: true,
	parseTagValue: false,
	trimValues: false,
	isArray: (name) => ['item', 'wp:postmeta'].includes(name),
}).parse(fs.readFileSync(path.join(exportDir, xmlFile), 'utf8'));
const items = wxr.rss.channel.item;
// WordPress login → display name (logins aren't written anywhere: some are derived from email addresses)
const displayNames = new Map(
	[wxr.rss.channel['wp:author'] ?? []].flat().map((a) => [String(a['wp:author_login']), String(a['wp:author_display_name'])]),
);

const restPosts = new Map(JSON.parse(fs.readFileSync(path.join(exportDir, 'posts.json'), 'utf8')).map((p) => [p.id, p]));
const media = new Map(JSON.parse(fs.readFileSync(path.join(exportDir, 'media.json'), 'utf8')).map((m) => [m.id, m]));
const altText = JSON.parse(fs.readFileSync(path.join(toolDir, 'alt-text.json'), 'utf8'));

// categories.csv: post_id → category (the `category` column wins over `suggested_category`)
const csvRows = parseCsv(fs.readFileSync(path.join(toolDir, 'categories.csv'), 'utf8').replace(/^﻿/, ''));
const csvHead = csvRows.shift();
const col = (name) => csvHead.indexOf(name);
const categoryOf = new Map(
	csvRows
		.filter((r) => r[col('post_id')])
		.map((r) => [Number(r[col('post_id')]), (r[col('category')] || r[col('suggested_category')]).trim()]),
);

// YouTube titles: looked up once through YouTube's public oEmbed endpoint, then kept in youtube-titles.json.
const ytCacheFile = path.join(toolDir, 'youtube-titles.json');
const youtubeTitles = fs.existsSync(ytCacheFile) ? JSON.parse(fs.readFileSync(ytCacheFile, 'utf8')) : {};
async function youtubeTitle(id) {
	if (!youtubeTitles[id]) {
		const res = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`);
		if (res.ok) youtubeTitles[id] = (await res.json()).title;
		else warn(`no title for YouTube video ${id} (oEmbed ${res.status})`);
	}
	return youtubeTitles[id] ?? 'YouTube video';
}

// ---------- plan: where each post goes ----------

const posts = items
	.filter((i) => i['wp:post_type'] === 'post' && i['wp:status'] === 'publish')
	.map((i) => {
		const id = Number(i['wp:post_id']);
		const rest = restPosts.get(id);
		if (!rest) throw new Error(`post ${id} is in the XML but not in posts.json`);
		const category = categoryOf.get(id);
		const cat = categories[category];
		if (!cat) throw new Error(`post ${id}: category "${category}" isn't in articles.mjs`);
		const slug = i['wp:post_name'];
		const settings = articles[id] ?? {};
		return {
			id,
			slug,
			cat,
			settings,
			title: settings.title ?? decodeEntities(rest.title.rendered),
			oldUrl: rest.link,
			newPath: `/${cat.dir}/${slug}/`,
			file: path.join(docsDir, cat.dir, `${slug}.md`),
			date: i['wp:post_date'],
			modified: i['wp:post_modified'],
			login: i['dc:creator'],
			html: i['content:encoded'],
			excerpt: rest.excerpt?.rendered ?? '',
		};
	});
const bySlug = new Map(posts.map((p) => [p.slug, p]));

// Old bluepilot.dev URL → path on the new site, or null to leave the link alone.
function mapOldUrl(href) {
	let u;
	try {
		u = new URL(href.trim().replace(/&amp;/g, '&'));
	} catch {
		return null;
	}
	if (!OLD_HOSTS.has(u.hostname)) return null;
	const dated = u.pathname.match(/^\/\d{4}\/\d{2}\/\d{2}\/([^/]+)(?:\/embed)?\/?$/);
	const slug = dated?.[1] ?? (u.pathname.replace(/\/$/, '') === '/announcements' ? u.searchParams.get('post') : null);
	if (slug) {
		const target = bySlug.get(slug);
		if (target) return target.newPath;
		warn(`link to unknown post "${slug}" left as is: ${href}`);
		return null;
	}
	if (u.pathname.replace(/\/$/, '') === '/announcements') return '/blog/';
	if (u.pathname.toLowerCase().replace(/\/$/, '') === '/faq') return '/faq/';
	return null; // store pages, home page, uploads: stay on bluepilot.dev
}
const pageTitles = { '/blog/': 'Releases & News', '/faq/': 'FAQ' };
const titleOfPath = (p) => posts.find((x) => x.newPath === p)?.title ?? pageTitles[p] ?? p;

// ---------- conversion ----------

const turndown = new TurndownService({
	headingStyle: 'atx',
	codeBlockStyle: 'fenced',
	bulletListMarker: '-',
	emDelimiter: '*',
	hr: '---',
});
turndown.use(gfm);
// Underscores inside words (CAN signal names like Lane_Assist_Data1) can't start emphasis, so don't escape them.
const defaultEscape = turndown.escape.bind(turndown);
turndown.escape = (text) => defaultEscape(text).replace(/(?<=[A-Za-z0-9])\\_(?=[A-Za-z0-9])/g, '_');
// Images: alt text as written (only brackets need escaping inside ![...]).
turndown.addRule('image', {
	filter: 'img',
	replacement: (_c, node) => {
		const alt = (node.getAttribute('alt') ?? '').replace(/([[\]])/g, '\\$1');
		return `![${alt}](${node.getAttribute('src')})`;
	},
});
// Video and poll placeholders made in cleanHtml() become raw HTML in the Markdown.
turndown.addRule('embeds', {
	filter: (node) => node.nodeName === 'DIV' && node.hasAttribute('data-embed'),
	replacement: (_c, node) => `\n\n${node.getAttribute('data-embed')}\n\n`,
});

const generated = [];
const redirects = [];
for (const post of posts) {
	const assetRel = path.relative(path.dirname(post.file), path.join(assetsDir, post.slug)).split(path.sep).join('/');
	const html = await cleanHtml(post, assetRel);
	let md = turndown.turndown(html);
	md = md
		.replace(/ /g, ' ')
		.replace(/[ \t]+$/gm, '')
		.replace(/\n{3,}/g, '\n\n')
		.trim();

	const isBlog = post.cat.dir === 'blog';
	const description = summary(post.excerpt);
	const fm = { title: post.title };
	if (description) fm.description = description;
	if (isBlog) {
		fm.date = dateOnly(post.date);
		const name = displayNames.get(String(post.login)) ?? '';
		fm.authors = authors[name] ?? (warn(`no author key for WordPress author "${name}"`), 'ajzride');
		fm.tags = [post.cat.blogTag];
		if (description) fm.excerpt = description;
	} else {
		const sidebar = {};
		if (post.settings.label) sidebar.label = post.settings.label;
		if (post.settings.order !== undefined) sidebar.order = post.settings.order;
		else sidebar.order = 100 + posts.filter((p) => p.cat === post.cat && p.date < post.date).length; // by date, after the ordered ones
		fm.sidebar = sidebar;
	}
	fm.lastUpdated = dateOnly(post.modified);
	fm.wp_url = post.oldUrl;

	const yaml = YAML.stringify(fm, { lineWidth: 0 }).replace(/^(date|lastUpdated): "?(\d{4}-\d{2}-\d{2})"?$/gm, '$1: $2T12:00:00Z'); // noon UTC: same calendar day in every US time zone
	fs.mkdirSync(path.dirname(post.file), { recursive: true });
	fs.writeFileSync(post.file, `---\n${yaml}---\n\n${md}\n`);
	generated.push(path.relative(repo, post.file));

	redirects.push([post.id, post.title, post.oldUrl, SITE + post.newPath]);
	redirects.push([post.id, post.title, `https://bluepilot.dev/announcements/?post=${post.slug}`, SITE + post.newPath]);
}
redirects.push(['', 'Release Notes and Announcements', 'https://bluepilot.dev/announcements/', `${SITE}/blog/`]);
redirects.push(['', 'FAQ', 'https://bluepilot.dev/faq/', `${SITE}/faq/`]);

// Remove files written by an earlier run that this run didn't write.
const manifestFile = path.join(toolDir, 'generated.json');
const previous = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : [];
for (const f of previous) {
	if (!generated.includes(f) && fs.existsSync(path.join(repo, f))) {
		fs.rmSync(path.join(repo, f));
		console.log(`removed ${f}`);
		const dir = path.dirname(path.join(repo, f));
		if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
	}
}
fs.writeFileSync(ytCacheFile, JSON.stringify(youtubeTitles, null, '\t') + '\n');
fs.writeFileSync(manifestFile, JSON.stringify(generated.sort(), null, '\t') + '\n');
fs.writeFileSync(
	path.join(toolDir, 'redirect-map.csv'),
	[['wp_post_id', 'title', 'old_url', 'new_url'], ...redirects].map((r) => r.map(csvCell).join(',')).join('\n') + '\n',
);

console.log(`${posts.length} articles written, ${generated.length - posts.length} other files.`);
for (const w of warnings) console.warn(`warning: ${w}`);

// ---------- helpers ----------

async function cleanHtml(post, assetRel) {
	let raw = post.html;
	// VideoPress block (a self-closing block comment with no HTML of its own)
	raw = raw.replace(/<!-- wp:videopress\/video (\{.*?\}) \/-->/gs, (_m, json) => {
		const { guid } = JSON.parse(json);
		return `<figure class="bp-videopress" data-guid="${guid}"></figure>`;
	});
	const { document } = parseHTML(`<!doctype html><html><body>${raw}</body></html>`);
	const body = document.body;

	// Block comments
	const walker = document.createTreeWalker(body, 128 /* comments */);
	const comments = [];
	while (walker.nextNode()) comments.push(walker.currentNode);
	comments.forEach((c) => c.remove());

	// Things that don't carry over
	body.querySelectorAll('script, .wp-block-comments').forEach((e) => e.remove());

	// Embeds
	for (const fig of body.querySelectorAll('figure.wp-block-embed, figure.wp-block-video, figure.bp-videopress')) {
		const url = (fig.textContent ?? '').trim();
		let replacement = null;
		if (fig.classList.contains('bp-videopress') || fig.classList.contains('is-provider-videopress')) {
			const guid = fig.getAttribute('data-guid') ?? url.match(/videopress\.com\/v\/(\w+)/)?.[1];
			replacement = embedDiv(document, videoPress(guid));
		} else if (/youtube\.com|youtu\.be/.test(url)) {
			replacement = embedDiv(document, await youtube(url));
		} else if (fig.classList.contains('is-type-wp-embed')) {
			const target = mapOldUrl(url);
			replacement = document.createElement('p');
			if (target) replacement.innerHTML = `See: <a href="${target}">${escapeHtml(titleOfPath(target))}</a>`;
			else replacement.innerHTML = `See: <a href="${escapeHtml(url)}">${escapeHtml(url)}</a>`;
		} else {
			warn(`${post.slug}: unknown embed left as a link: ${url}`);
			replacement = document.createElement('p');
			replacement.innerHTML = `<a href="${escapeHtml(url)}">${escapeHtml(url)}</a>`;
		}
		fig.replaceWith(replacement);
	}
	for (const poll of body.querySelectorAll('.strawpoll-embed')) {
		const src = poll.querySelector('iframe')?.getAttribute('src');
		poll.replaceWith(
			embedDiv(
				document,
				`<iframe class="bp-poll" src="${escapeHtml(src)}" title="${escapeHtml(poll.querySelector('iframe')?.getAttribute('title') ?? 'Poll')}" loading="lazy"></iframe>`,
			),
		);
	}

	// Images: full-size original, stored with the article, with alt text
	for (const img of body.querySelectorAll('img')) {
		const id = Number((img.getAttribute('class') ?? '').match(/wp-image-(\d+)/)?.[1]);
		const m = media.get(id);
		const url = m?.source_url ?? img.getAttribute('src');
		const name = fileName(url);
		const key = `${post.slug}/${name}`;
		if (imageReplacements[key]) {
			(img.closest('figure') ?? img).replaceWith(embedDiv(document, imageReplacements[key].trim()));
			continue;
		}
		const dest = path.join(assetsDir, post.slug, name);
		if (!fs.existsSync(dest)) await download(url, dest);
		generated.push(path.relative(repo, dest));
		if (!altText[key]) warn(`no alt text for ${key}`);
		img.setAttribute('src', `${assetRel}/${name}`);
		img.setAttribute('alt', altText[key] ?? '');
		const fig = img.closest('figure');
		if (fig) fig.replaceWith(img);
	}

	// Headings: the page title is the h1, so the post's top heading level becomes h2
	const headings = [...body.querySelectorAll('h1, h2, h3, h4, h5, h6')];
	if (headings.length) {
		const top = Math.min(...headings.map((h) => Number(h.tagName[1])));
		for (const h of headings) {
			const level = Math.min(6, Math.max(2, Number(h.tagName[1]) - top + 2));
			const n = document.createElement(`h${level}`);
			n.innerHTML = h.innerHTML;
			h.replaceWith(n);
		}
	}

	// Headings are bold already: unwrap <strong>/<b> inside them
	body.querySelectorAll('h2 strong, h2 b, h3 strong, h3 b, h4 strong, h4 b, h5 strong, h5 b, h6 strong, h6 b').forEach((b) =>
		b.replaceWith(...b.childNodes),
	);

	// Empty links (anchors copied from forum posts) and empty paragraphs
	body.querySelectorAll('a').forEach((a) => {
		if (!a.textContent.trim() && !a.querySelector('img')) a.remove();
	});
	body.querySelectorAll('p').forEach((p) => {
		while (p.firstChild?.nodeName === 'BR') p.firstChild.remove();
		while (p.lastChild?.nodeName === 'BR') p.lastChild.remove();
		if (!p.textContent.trim() && !p.querySelector('img, iframe, a')) p.remove();
	});

	// Tables without a header row: the first row is the header
	for (const table of body.querySelectorAll('table')) {
		if (table.querySelector('th')) continue;
		const first = table.querySelector('tr');
		if (!first) continue;
		const thead = document.createElement('thead');
		const tr = document.createElement('tr');
		for (const td of first.querySelectorAll('td')) {
			const th = document.createElement('th');
			th.innerHTML = td.innerHTML.trim();
			tr.appendChild(th);
		}
		thead.appendChild(tr);
		first.remove();
		table.insertBefore(thead, table.firstChild);
	}

	// Code blocks: drop the blank lines WordPress keeps around the code
	body.querySelectorAll('pre code').forEach((c) => (c.textContent = c.textContent.replace(/^\n+|\s+$/g, '')));

	// Links. A stray "&nbsp" typed into a URL is dropped. Link text that is itself a URL loses any formatting
	// inside it; if the link goes to an old post, the text becomes the article title.
	for (const a of body.querySelectorAll('a[href]')) {
		let href = a.getAttribute('href').trim().replace(/&(?:amp;)?nbsp;?$/, '');
		// A web address typed without https:// (e.g. "bit.ly/bp601beta") is a broken relative link: add the scheme.
		if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(href)) href = `https://${href}`;
		const text = a.textContent.trim();
		if (/^https?:\/\//i.test(text)) {
			a.textContent = text.replace(/&(?:amp;)?nbsp;?$/, '');
			if (a.nextSibling?.nodeType === 3 && /&(?:amp;)?nbsp/.test(text)) a.nextSibling.data = a.nextSibling.data.replace(/^;/, '');
		}
		const target = mapOldUrl(href);
		if (target) {
			if (/^https?:\/\//i.test(text)) a.textContent = titleOfPath(target);
			href = target;
		}
		a.setAttribute('href', href);
	}
	// Old post URLs written as plain text → links with the article title
	const oldUrlRe = /https?:\/\/(?:www\.)?bluepilot\.dev\/(?:\d{4}\/\d{2}\/\d{2}\/[a-z0-9-]+\/?|announcements\/\?post=[a-z0-9-]+)/gi;
	const textWalker = document.createTreeWalker(body, 4 /* text */);
	const texts = [];
	while (textWalker.nextNode()) texts.push(textWalker.currentNode);
	for (const t of texts) {
		if (t.parentNode.closest('a, code, pre') || !oldUrlRe.test(t.data)) continue;
		oldUrlRe.lastIndex = 0;
		const span = document.createElement('span');
		span.innerHTML = escapeHtml(t.data).replace(oldUrlRe, (url) => {
			const target = mapOldUrl(url);
			return target ? `<a href="${target}">${escapeHtml(titleOfPath(target))}</a>` : url;
		});
		t.replaceWith(...span.childNodes);
	}

	// Presentation attributes WordPress adds
	body.querySelectorAll('[class], [style], [id]').forEach((e) => {
		e.removeAttribute('class');
		e.removeAttribute('style');
		e.removeAttribute('id');
	});
	return body.innerHTML;
}

function embedDiv(document, html) {
	const d = document.createElement('div');
	d.setAttribute('data-embed', html);
	d.textContent = 'embed'; // turndown drops empty elements before custom rules run
	return d;
}

async function youtube(url) {
	const u = new URL(url);
	const id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : (u.searchParams.get('v') ?? u.pathname.split('/').pop());
	const start = u.searchParams.get('t')?.replace(/s$/, '');
	const title = await youtubeTitle(id);
	const src = `https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ''}`;
	return `<iframe class="bp-video" src="${src}" title="${escapeHtml(title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
}

function videoPress(guid) {
	const m = [...media.values()].find((x) => x.media_details?.videopress?.guid === guid);
	const vp = m?.media_details?.videopress ?? {};
	const portrait = vp.height > vp.width;
	const title = vp.title && !/^\w+-mp4$|^[0-9a-f-]+-mp4$/.test(vp.title) ? vp.title : 'Video';
	return (
		`<!-- VideoPress video ${guid}: to be replaced with a YouTube embed -->\n` +
		`<iframe class="bp-video${portrait ? ' bp-video-portrait' : ''}" src="https://videopress.com/embed/${guid}?cover=1&amp;preloadContent=metadata" title="${escapeHtml(title)}" loading="lazy" allowfullscreen></iframe>`
	);
}

async function download(url, dest) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`download failed (${res.status}): ${url}`);
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
	console.log(`downloaded ${path.relative(repo, dest)}`);
}

function fileName(url) {
	const base = decodeURIComponent(new URL(url).pathname.split('/').pop());
	return base
		.replace(/[^A-Za-z0-9._-]+/g, '-')
		.replace(/-+/g, '-')
		.toLowerCase();
}

function summary(excerptHtml) {
	const text = decodeEntities(excerptHtml.replace(/<[^>]+>/g, ' '))
		.replace(/\[(?:…|&hellip;|\.\.\.)\]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (!text) return '';
	if (text.length <= 160) return text;
	return text.slice(0, 157).replace(/\s+\S*$/, '') + '…';
}

function dateOnly(wpDate) {
	return String(wpDate).slice(0, 10);
}

function decodeEntities(s) {
	return String(s)
		.replace(/&#(\d+);/g, (_m, n) => String.fromCodePoint(Number(n)))
		.replace(/&#x([0-9a-f]+);/gi, (_m, n) => String.fromCodePoint(parseInt(n, 16)))
		.replace(/&nbsp;/g, ' ')
		.replace(/&hellip;/g, '…')
		.replace(/&quot;/g, '"')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&');
}

function escapeHtml(s) {
	return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function csvCell(v) {
	const s = String(v);
	return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function parseCsv(text) {
	const rows = [];
	let row = [], cell = '', quoted = false;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i];
		if (quoted) {
			if (ch === '"' && text[i + 1] === '"') (cell += '"'), i++;
			else if (ch === '"') quoted = false;
			else cell += ch;
		} else if (ch === '"') quoted = true;
		else if (ch === ',') row.push(cell), (cell = '');
		else if (ch === '\n' || ch === '\r') {
			if (ch === '\r' && text[i + 1] === '\n') i++;
			row.push(cell), rows.push(row), (row = []), (cell = '');
		} else cell += ch;
	}
	if (cell || row.length) row.push(cell), rows.push(row);
	return rows;
}
