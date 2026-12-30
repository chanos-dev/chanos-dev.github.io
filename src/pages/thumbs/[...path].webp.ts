import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getPosts, thumbPath } from '../../lib/posts';

// 글의 image(public 폴더 기준 경로)를 목록용 작은 그림으로 만든다.
export async function getStaticPaths() {
  const images = new Set((await getPosts()).flatMap((post) => post.data.image ?? []));
  return [...images].map((image) => ({ params: { path: thumbPath(image) }, props: { image } }));
}

export const GET: APIRoute = async ({ props }) => {
  const file = await sharp(`public${props.image}`).resize(480, 270, { fit: 'cover' }).webp({ quality: 82 }).toBuffer();
  return new Response(new Uint8Array(file), { headers: { 'Content-Type': 'image/webp' } });
};
