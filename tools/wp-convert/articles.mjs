// Per-article settings for the WordPress conversion, keyed by WordPress post ID.
//
// Which section an article goes in comes from categories.csv (the `category` column, or `suggested_category` when
// that's blank). This file only adds what the CSV doesn't hold:
//   label  shorter text for the sidebar, when the title is long
//   order  position in its section's sidebar (lower first); articles without one follow, oldest first
//   title  a corrected title (the old one is kept on WordPress)

export const articles = {
	// Getting Started
	765: { order: 1, label: "Beginner's guide" },
	119: { order: 2, label: 'Which version should I install?' },
	339: { order: 3 },
	233: { order: 4, label: 'My Ford has LKA and ACC. Why is it not supported?' },
	365: { order: 5 },
	476: { order: 6 },
	544: { order: 7 },

	// Troubleshooting (the new "How to ask for help" page is order 0)
	378: { label: 'Nothing happens when I start my vehicle, or CAN errors' },
	125: { label: 'Stuck at the comma logo while installing' },
	229: { label: 'Experimental mode is greyed out' },
	272: { label: 'Cannot switch models on BluePilot 4.0' },
	318: { label: 'Radar errors on CAN FD Fords (bp-3.x and 4.x)' },
	330: { label: 'A setting is greyed out' },

	// Settings & Tuning
	733: { order: 1, label: 'Most recommended settings', title: 'BluePilot Most Frequently Recommended Settings' },
	611: { order: 2, label: 'Parameters and tuning' },

	// Ford Controls: the background series first, then the rest by date
	100: { order: 1, label: 'What is "the model"?' },
	104: { order: 2, label: 'How Ford lateral controls work' },
	107: { order: 3, label: 'Desired vs predicted curvature' },
	481: { order: 4, label: 'Ford CAN FD lateral control signals' },
	582: { order: 5, label: 'Limits of Ford lane assist signals' },
	634: { order: 6, label: 'Red lights, traffic jams and ADAS limits' },
	648: { order: 7, label: 'Ford longitudinal control (ACC)' },
	811: { order: 8 },
	938: { order: 9, label: 'BluePilot 7.0: the return of angle control' },

	// Torque Interceptor, by date
	865: { order: 1, label: 'Bypassing the Ford PSCM' },
	883: { order: 2 },
	1053: { order: 3, label: 'Safety overview' },
	1071: { order: 4 },
};

// Images that are really text (a table or list captured as a screenshot) are replaced by Markdown, so they can be
// searched, read by screen readers and edited. Keyed by "<post slug>/<image file name>".
export const imageReplacements = {
	'what-exactly-are-the-limits-of-ford-lane-assist-signals/image.png': `
| Test | Curvature | Curvature Rate | Path Angle | Path Offset | Max front wheel angle achieved |
|---:|---|---|---|---|---:|
| 1 | Max | 0 | 0 | 0 | 4 |
| 2 | Max | Max | 0 | 0 | 6 |
| 3 | Max | 0 | Max | 0 | 11 |
| 4 | Max | 0 | 0 | Max | 7 |
| 5 | 0 | Max | 0 | 0 | 4 |
| 6 | 0 | Max | Max | 0 | 11 |
| 7 | 0 | Max | 0 | Max | 3 |
| 8 | 0 | 0 | Max | 0 | 9 |
| 9 | 0 | 0 | Max | Max | 12 |
| 10 | 0 | 0 | 0 | Max | 2 |
| 11 | Max | Max | Max | Max | 15 |
| 12 | Max | 0 | Max | Max | 15 |
| 13 | Max | Max | 0 | Max | 8 |
| 14 | Max | Max | Max | 0 | 15 |
| 15 | Min | Min | Min | Min | -14 |`,
	'bypassing-the-ford-pscm-a-first-look-at-a-ford-torque-interceptor/screenshot-2026-06-16-at-8.59.59-am.png': `
| Vehicle | Status |
|---|---|
| Ford F-150 (incl. 2024+) | Confirmed |
| Ford Bronco (6th gen) | Confirmed |
| Ford Expedition | Confirmed |
| Lincoln Navigator | Confirmed |
| Ford Escape / Bronco Sport | Expected, needs confirming |
| Ford Mustang Mach-E | Expected, needs confirming |
| Ford Maverick | Expected, needs confirming |
| Ford Explorer | Expected, needs confirming |
| Ford Transit | Needs research |
| Mustang (coupe) | Needs research |
| Ford Super Duty (F-250/350/450) | Needs research, wiring concept does not match all other Fords |

"Confirmed" = we've validated the sensor architecture. "Expected" = almost certainly the same design, but we want a test
vehicle first. "Needs research" = promising but unverified, and a great place for community help if you've got one and
a willingness to scope some wires.`,
};

// Category (as written in categories.csv) → where its articles go.
// `dir` is under src/content/docs/. Blog categories also become a tag on the post.
export const categories = {
	'Getting Started': { dir: 'getting-started' },
	Troubleshooting: { dir: 'troubleshooting' },
	'Settings & Tuning': { dir: 'settings-and-tuning' },
	'Ford Controls': { dir: 'ford-controls' },
	'Torque Interceptor': { dir: 'torque-interceptor' },
	Releases: { dir: 'blog', blogTag: 'Releases' },
	News: { dir: 'blog', blogTag: 'News' },
};

// WordPress author display name → starlight-blog author key (see astro.config.mjs).
// (Display names, not logins: some logins are derived from email addresses.)
export const authors = {
	ajzride: 'ajzride',
	'Anthony Gambino': 'anthony-gambino',
};
