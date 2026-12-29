// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.bluepilot.dev',
	integrations: [
		starlight({
			title: 'BluePilot Docs',
			description: 'Guides, troubleshooting and release notes for BluePilot, openpilot tuned for Ford vehicles.',
			favicon: '/favicon.svg',
			social: [
				{ icon: 'github', label: 'BluePilot on GitHub', href: 'https://github.com/BluePilotDev/bluepilot' },
				{ icon: 'discord', label: 'BluePilot Discord', href: 'https://discord.gg/NvPz2SZdR' },
			],
			// "Edit page" link on every page opens the file in GitHub's web editor.
			editLink: { baseUrl: 'https://github.com/BluePilotDev/website/edit/main/' },
			lastUpdated: true,
			customCss: [
				'@fontsource/public-sans/400.css',
				'@fontsource/public-sans/600.css',
				'@fontsource/saira/600.css',
				'@fontsource/saira/700.css',
				'@fontsource/ibm-plex-mono/400.css',
				'./src/styles/bluepilot.css',
			],
			components: {
				Footer: './src/components/Footer.astro',
			},
			// One sidebar group per category. Each group lists every page in its folder.
			sidebar: [
				{ label: 'FAQ', link: '/faq/' },
				{ label: 'Getting Started', items: [{ autogenerate: { directory: 'getting-started' } }] },
				{ label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
				{ label: 'Settings & Tuning', items: [{ autogenerate: { directory: 'settings-and-tuning' } }] },
				{ label: 'Ford Controls', items: [{ autogenerate: { directory: 'ford-controls' } }] },
				{ label: 'Torque Interceptor', items: [{ autogenerate: { directory: 'torque-interceptor' } }] },
				{ label: 'Hardware store (bluepilot.dev)', link: 'https://bluepilot.dev/', attrs: { target: '_blank' } },
			],
			plugins: [
				starlightBlog({
					title: 'Releases & News',
					navigation: 'header-end',
					authors: {
						ajzride: { name: 'ajzride' },
						'anthony-gambino': { name: 'Anthony Gambino' },
						nitrobass24: { name: 'nitrobass24' },
					},
				}),
			],
		}),
	],
});
