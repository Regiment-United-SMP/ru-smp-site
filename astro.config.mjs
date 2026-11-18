// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import lucode from 'lucode-starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			
			title: 'RU★SMP',
			sidebar: [
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Guide', slug: 'guides/getting-started' },
					],
				},
				// {
				// 	label: 'Reference',
				// 	items: [{ autogenerate: { directory: 'reference' } }],
				// },
			],
			plugins: [
                lucode({
                    navLinks: [
                        { label: 'Docs - WIP', link: '/guides/getting-started/' },
                    ],
					footerText:
						'Made with <3 by Lucy. | Powered by Astro / Starlight.'
                }),
            ],
		}),
	],
});
