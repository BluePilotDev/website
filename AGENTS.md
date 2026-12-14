# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Copilot, Cursor and others) working on this repository. People
are welcome to read it too: it is the house style for the site.

This repo is the source of **[docs.bluepilot.dev](https://docs.bluepilot.dev)**, the documentation site for
[BluePilot](https://github.com/BluePilotDev/bluepilot), openpilot tuned for Ford vehicles. It is built with Astro,
Starlight and starlight-blog, and every merge to `main` publishes to GitHub Pages. The hardware store is a separate
WordPress site at bluepilot.dev; nothing here changes it.

## Ground rules

- **Get the facts right, or leave them out.** Readers change settings and install software in their cars based on these
  pages. Never invent parameter names, setting values, version numbers, branch names, compatibility claims or install
  steps. Take them from the BluePilot repo, an existing article or the person you're working for, and if you can't
  confirm something, ask or leave a `<!-- TODO: confirm ... -->` comment instead of guessing.
- **One change per pull request.** Don't reformat, re-word or "tidy" articles you weren't asked to touch. Many articles
  are in the original author's voice, typos included; fix spelling only in the text you're already changing, or when
  asked.
- **Keep personal data out.** No email addresses, VINs, dongle IDs, route IDs, device names, home or work locations,
  phone numbers or real names that the person hasn't chosen to publish. Screenshots from comma connect, the device or a
  car often show these: blur them before committing (see Images).
- **Don't run the WordPress converter.** `tools/wp-convert/` did the one-time move from WordPress and is kept for the
  record and the redirect map. Running it again would overwrite every article edited since. Its source export is not in
  this repo and must never be added.
- **Content is CC BY-SA 4.0.** Don't paste in text or images you don't have the right to share, such as whole pages from
  comma.ai, Ford or other projects. Link to them and summarise instead. BluePilot is not affiliated with comma.ai or Ford;
  don't write anything that suggests otherwise.

## Where things go

| Content | Location |
|---|---|
| Article | `src/content/docs/<section>/<slug>.md` |
| Release announcement or news post | `src/content/docs/blog/<slug>.md` |
| FAQ entry | `src/content/docs/faq.md` |
| Images for an article | `src/assets/articles/<slug>/` |

Sections: `getting-started`, `troubleshooting`, `settings-and-tuning`, `ford-controls`, `torque-interceptor`. Each has
an `index.mdx` overview that lists its articles automatically; don't edit it to add an article. A new section needs a
folder, an `index.mdx` like the existing ones, and a sidebar group in `astro.config.mjs`: check with the maintainers
first.

The file name is the URL: `src/content/docs/troubleshooting/foo-bar.md` is published at `/troubleshooting/foo-bar/`.
Use lowercase words joined by hyphens. **Never rename or move a published article** without being asked: other sites,
Discord messages and the old WordPress redirects point at these URLs.

## Front matter

Article:

```yaml
---
title: Why is Experimental Mode greyed out?
description: One sentence saying what the reader will learn. Shown on the section page and in search results.
sidebar:
  label: Experimental Mode greyed out   # optional: a shorter name for the sidebar
  order: 8                              # position in the section
---
```

- `title` and `description` are required for new articles. Write the description yourself; don't copy the first line.
- `sidebar.order`: look at the other articles in the section and pick the number that puts the new one where it belongs.
  Without a reason to do otherwise, use one more than the highest. Troubleshooting uses 100 and up, by date; 0 is "How to
  ask for help".
- Leave out `lastUpdated`: the date comes from git. Some moved articles carry a fixed `lastUpdated`; when you make a real
  change to one, delete that line.
- `wp_url` is only for articles moved from WordPress. Never add it, and don't remove it.

Blog post:

```yaml
---
title: BluePilot 7.2 is now available
description: One sentence summary.
date: 2026-12-20T12:00:00Z    # publication date; keep the T12:00:00Z so it shows the right day everywhere
authors: ajzride              # a key from the authors list in astro.config.mjs
tags:
  - Releases                  # Releases for a new version or branch, News for anything else
excerpt: Two or three sentences for the blog index.
---
```

New authors are added to `starlightBlog({ authors: … })` in `astro.config.mjs`, with the name they want shown.

## Writing style

- Write for a Ford owner who has a comma device but isn't a developer. Explain a term the first time you use it, or link
  to the article that does.
- Plain, direct sentences. Say what to do, in order. Use numbered steps for procedures and say what the reader should
  see when a step worked.
- Spell names the way the projects do: BluePilot, openpilot, sunnypilot, comma, AGNOS, BlueCruise.
- Headings start at `##`: the title is the page's `#`. Don't skip levels.
- Name the version or branch that a piece of advice applies to, such as "on bp-7.0 and newer". Settings and behaviour
  change between releases.
- For warnings and tips, use Starlight asides, not bold text:

  ```md
  :::caution[Routes show where you drove]
  Making a route public lets anyone with the link see it.
  :::
  ```

  Types: `note`, `tip`, `caution`, `danger`. Use `danger` only for things that can hurt someone or damage the car.

## Links

- Link to other pages on this site by path, with the trailing slash: `[the beginner's guide](/getting-started/the-beginners-guide-to-bluepilot-on-ford-vehicles/)`.
- Never link to an article on bluepilot.dev: they redirect here, so link to the page here. Store links to bluepilot.dev
  are fine.
- Give links meaningful text, not "click here" or a bare URL, unless the URL itself is what the reader needs to copy
  (an install URL, for example; put those in backticks or a code block).

## Images

- Put them in `src/assets/articles/<slug>/` and link with a relative path, so Astro resizes and compresses them:
  `![What the image shows](../../../assets/articles/<slug>/file.png)`. Not in `public/`.
- Every image needs alt text that says what it shows and why it's there. If it's a chart or table, put the numbers in a
  real Markdown table and use the image only if it adds something.
- Blur personal data before committing (see Ground rules), and check the file you commit, not just the preview.
  Pixelate, then blur: a light blur alone can often be reversed.
- Crop to what matters. Keep files under about 1 MB; PNG for screenshots, JPEG or WebP for photos.

## Videos

Don't commit video files. Upload to YouTube and embed with the privacy-enhanced domain:

```html
<iframe class="bp-video" src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Video title" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
```

Use `class="bp-video bp-video-portrait"` for portrait (phone) videos. The `title` should be the video's real title.

## Checking your work

Needs Node.js 22.23 or newer.

```sh
npm install
npm run build   # must pass: CI runs the same build on every pull request
npm run dev     # preview at http://localhost:4321
```

Before opening a pull request:

1. `npm run build` passes with no warnings.
2. Open the page in `npm run dev`. Check the headings, lists, images, asides and embeds, and that it appears in the
   sidebar and on its section's overview page where you expect.
3. Click every link you added.
4. Re-read the diff for personal data in text and images.

In the pull request, say what changed and why, and where the facts came from (a release, a commit, a test drive). Don't
merge it yourself: a maintainer reviews and merges.
