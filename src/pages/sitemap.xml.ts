import type { APIContext } from 'astro';
import { getCategories, getPosts, getTags, PAGE_SIZE, postUrl } from '../lib/posts';

// 검색엔진에 이미 등록된 /sitemap.xml 주소를 유지하려고 직접 만든다.
export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  const pages = Math.ceil(posts.length / PAGE_SIZE);
  const urls: { path: string; date?: Date }[] = [
    { path: '/' },
    ...posts.map((post) => ({ path: postUrl(post), date: post.data.date })),
    ...['/categories/', '/tags/', '/archives/', '/about/'].map((path) => ({ path })),
    ...getCategories(posts).map(({ slug }) => ({ path: `/categories/${slug}/` })),
    ...getTags(posts).map(({ slug }) => ({ path: `/tags/${slug}/` })),
    ...Array.from({ length: pages - 1 }, (_, i) => ({ path: `/page${i + 2}/` })),
  ];
  const body = urls
    .map(({ path, date }) => `<url><loc>${new URL(path, site).href}</loc>${date ? `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
