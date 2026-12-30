import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export interface Group { name: string; slug: string; posts: Post[] }

export const PAGE_SIZE = 10;

export async function getPosts(): Promise<Post[]> {
  return (await getCollection('posts')).sort((a, b) => +b.data.date - +a.data.date);
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;

/** 목록용 썸네일 경로. /assets/img/a.png → assets/img/a */
export const thumbPath = (image: string) => image.replace(/^\//, '').replace(/\.[^./]+$/, '');

// Jekyll의 slugify와 같은 규칙. 기존 태그와 카테고리 주소를 유지한다.
export const slugify = (text: string) =>
  text.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

export const formatDate = (date: Date) => date.toISOString().slice(0, 10).replaceAll('-', '.');

function group(posts: Post[], names: (post: Post) => string[]): Group[] {
  const groups = new Map<string, Group>();
  for (const post of posts) {
    for (const name of names(post)) {
      const slug = slugify(name);
      const found = groups.get(slug) ?? { name: name.trim(), slug, posts: [] };
      if (!found.posts.includes(post)) found.posts.push(post);
      groups.set(slug, found);
    }
  }
  return [...groups.values()].sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name));
}

export const getTags = (posts: Post[]) => group(posts, (post) => post.data.tags);
export const getCategories = (posts: Post[]) => group(posts, (post) => [post.data.category]);

const plain = (text: string) =>
  text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<\/?[a-z][^>]*>|\*\*|[`\\]/gi, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\p{Extended_Pictographic}|\uFE0F/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

/** 목록과 검색 결과에 쓰는 요약. description이 짧거나 영어 단어뿐이면 본문 앞부분에서 가져온다. */
export function summary(post: Post): string {
  const { description, title } = post.data;
  if (description.length >= 25 && /[가-힣]/.test(description)) return description;
  const lines = (post.body ?? '')
    .replace(/^\s*```[\s\S]*?^\s*```/gm, '')
    .split('\n')
    .filter((line) => !/^\s*([>#|<]|---|!\[|\[|\/\/)/.test(line))
    .map((line) => plain(line.replace(/^\s*([-*]|\d+\.)\s+/, '')))
    .filter((line) => line.length >= 24 && (line.match(/[가-힣]/g)?.length ?? 0) >= 10 && !/^(안녕하세요|오늘은|ES )|https?:/.test(line));
  const text = lines[0] ?? (description || title);
  return text.length > 150 ? `${text.slice(0, 149).trimEnd()}…` : text;
}
