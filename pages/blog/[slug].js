import { getPostSlugs, getPostBySlug, markdownToHtml } from '../../lib/posts';

export default function Post({ meta, contentHtml }) {
  return (
    <div className='max-w-4xl mx-auto p-6'>
      <article>
        <h1 className='text-2xl font-bold'>{meta.title}</h1>
        <p className='text-sm text-slate-500'>{meta.date}</p>
        <div
          className='prose mt-4'
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </article>
    </div>
  );
}

export async function getStaticPaths() {
  const slugs = getPostSlugs();
  const paths = slugs.map((f) => ({
    params: { slug: f.replace(/\.md$/, '') },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const { meta, content } = getPostBySlug(params.slug);
  const contentHtml = await markdownToHtml(content);
  return { props: { meta, contentHtml } };
}
