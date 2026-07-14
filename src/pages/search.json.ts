import { getCollection } from 'astro:content';

export async function GET() {
  const posts = await getCollection('posts');
  const docs = await getCollection('docs');
  const gallery = await getCollection('gallery');

  const searchIndex = [
    ...posts.map(post => ({
      type: 'post',
      title: post.data.title,
      description: post.data.description,
      url: `/posts/${post.id}`,
      tags: post.data.tags,
      date: post.data.pubDate.toISOString(),
    })),
    ...docs.map(doc => ({
      type: 'doc',
      title: doc.data.title,
      description: doc.data.description,
      url: `/docs/${doc.id}`,
      category: doc.data.category,
    })),
    ...gallery.map(img => ({
      type: 'gallery',
      title: img.data.title,
      description: img.data.description || '',
      url: `/gallery?tag=${encodeURIComponent(img.data.tags[0] || '')}`,
      tags: img.data.tags,
    })),
  ];

  return new Response(JSON.stringify(searchIndex), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}