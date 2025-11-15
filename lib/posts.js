import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDir = path.join(process.cwd(), 'posts');

export function getPostSlugs() {
  return fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'));
}

export function getPostBySlug(slug) {
  const fullPath = path.join(postsDir, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  return { meta: data, content };
}

export async function markdownToHtml(markdown) {
  const result = await remark().use(html).process(markdown);
  return result.toString();
}

export async function getAllPosts() {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((filename) => {
      const slug = filename.replace(/\.md$/, '');
      const { meta } = getPostBySlug(slug);
      return { slug, title: meta.title || slug, date: meta.date || '' };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return posts;
}
