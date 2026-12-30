import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postUrl, summary } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'chanos 기술 블로그',
    description: '.NET 개발을 하면서 궁금했던 것들을 찾아보고 기록합니다.',
    site: context.site!,
    customData: '<language>ko</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      link: postUrl(post),
      pubDate: post.data.date,
      description: summary(post),
      categories: [post.data.category],
    })),
  });
}
