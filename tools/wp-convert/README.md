# WordPress conversion

One-time tool that moved the articles of the old bluepilot.dev WordPress site into this repo. Kept so the migration can
be repeated or audited; it isn't part of the site build.

```sh
node tools/wp-convert/convert.mjs "<folder with the WordPress export>"
```

The export folder holds `bluepilot.WordPress.*.xml`, `posts.json` and `media.json`. **Keep the export out of this repo**:
it contains email addresses and drafts.

| File | What it is |
|---|---|
| `convert.mjs` | The converter. Comments at the top say what it does. |
| `categories.csv` | Which section each post goes in (`category`, or `suggested_category` when blank). |
| `articles.mjs` | Sidebar labels and order, corrected titles, images replaced by tables, category → folder. |
| `alt-text.json` | Alt text for the images that came from WordPress (it had none). |
| `youtube-titles.json` | Cached YouTube video titles, used as the embeds' accessible titles. |
| `redirect-map.csv` | Output: every old bluepilot.dev URL and the page that replaces it. |
| `generated.json` | Output: the files the last run wrote. A re-run deletes any of them it no longer writes. |

**A re-run overwrites every generated article.** Once articles have been edited in the repo, change them directly and
don't re-run this tool. Pages written by hand (`faq.md`, `troubleshooting/how-to-ask-for-help.md`, the section
overviews, the home page) aren't touched by it.
