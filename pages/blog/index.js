import Link from 'next/link';
import { getAllPosts } from '../../lib/posts';

export default function BlogIndex({ posts }) {
  return (
    <div className='max-w-4xl mx-auto p-6'>
      <h2 className='text-2xl font-semibold mb-4'>Blog</h2>
      <ul className='space-y-4'>
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/blog/${p.slug}`}
              className='block p-4 border rounded hover:shadow'
            >
              <h3 className='font-semibold'>{p.title}</h3>
              <p className='text-sm text-slate-500'>{p.date}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function getStaticProps() {
  const posts = await getAllPosts();
  return { props: { posts } };
}
