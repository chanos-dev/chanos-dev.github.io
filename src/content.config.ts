import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  // 날짜로 시작하는 파일만 글로 취급한다. 주소는 Jekyll 때와 같이 파일 이름에서 날짜를 뺀 값이다.
  loader: glob({
    base: './src/content/posts',
    pattern: '[0-9]*.md',
    generateId: ({ entry }) => entry.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().default(''),
    image: z.string().optional(),
    category: z.string(),
    tags: z.array(z.coerce.string()).default([]),
  }),
});

export const collections = { posts };
