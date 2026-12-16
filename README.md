# BluePilot Docs

Source for **[docs.bluepilot.dev](https://docs.bluepilot.dev)**: guides, troubleshooting and release notes for
[BluePilot](https://github.com/BluePilotDev/bluepilot), openpilot tuned for Ford vehicles. The hardware store stays at
[bluepilot.dev](https://bluepilot.dev).

The site is built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), with
[starlight-blog](https://github.com/HiDeoo/starlight-blog) for release notes and news. GitHub Actions builds every pull
request and publishes `main` to GitHub Pages.

## Fixing or adding an article

The quickest way is the **Edit page** link at the bottom of any page. It opens the file in GitHub's editor, and saving
it opens a pull request. A full contributor guide is coming. If you use an AI agent, it should follow
[AGENTS.md](AGENTS.md), which is also the site's house style.

## Where things are

| Path | What it holds |
|---|---|
| `src/content/docs/<section>/` | Articles, one Markdown file each. Sections: `getting-started`, `troubleshooting`, `settings-and-tuning`, `ford-controls`, `torque-interceptor` |
| `src/content/docs/blog/` | Release announcements and news |
| `src/content/docs/faq.md` | Frequently asked questions |
| `src/assets/articles/<article>/` | Images used by an article |
| `src/content/docs/index.mdx` | Home page |
| `src/styles/bluepilot.css` | Colours and fonts |
| `astro.config.mjs` | Site settings and the sidebar |
| `src/content.config.ts` | Front matter fields an article may have |
| `tools/wp-convert/` | The one-time WordPress conversion, and the old-URL → new-URL redirect map |

## Running it locally

Needs Node.js 22.23 or newer.

```sh
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # full build into dist/, as CI does
```

## License

Content is licensed under [CC BY-SA 4.0](LICENSE). By contributing you agree your contribution is published under it.
