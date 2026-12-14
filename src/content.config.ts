import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { blogSchema } from 'starlight-blog/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: (context) =>
				blogSchema(context).extend({
					// Address of the page on the old WordPress site, for articles moved from it.
					// Used to build the redirect map. New articles leave it out.
					wp_url: z.url().optional(),
				}),
		}),
	}),
};
