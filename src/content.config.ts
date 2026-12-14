import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const article = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/article' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishedOn: z.date(),
    // z.date() ではなく string: "2015-08-06 01:43:33 +0900" 形式は YAML の timestamp として読まれず、
    // Date に変換すると表示がビルド環境のタイムゾーン依存の Date#toString() になってしまうため
    createdAt: z.string(),
    updatedAt: z.string(),
    imageUrl: z.string().optional(),
  }),
});

export const collections = { article };
