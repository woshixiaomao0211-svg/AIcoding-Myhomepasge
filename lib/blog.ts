import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface BlogFrontmatter {
  title: string;
  date: string;
  summary: string;
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogFrontmatter;
}

const BLOGS_DIR = path.join(process.cwd(), "public", "blogs");

/**
 * 获取所有博客文章（按日期倒序，只含 frontmatter）
 */
export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOGS_DIR)) return [];

  const files = fs.readdirSync(BLOGS_DIR).filter((f) => f.endsWith(".mdx"));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const filePath = path.join(BLOGS_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);

    return {
      slug,
      frontmatter: {
        title: data.title ?? slug,
        date: data.date ?? "",
        summary: data.summary ?? "",
      },
    };
  });

  // 按日期倒序排列
  posts.sort((a, b) => {
    if (!a.frontmatter.date) return 1;
    if (!b.frontmatter.date) return -1;
    return b.frontmatter.date.localeCompare(a.frontmatter.date);
  });

  return posts;
}

/**
 * 根据 slug 获取单篇文章（含原始内容，供 MDXRemote 渲染）
 */
export function getPostBySlug(slug: string): {
  frontmatter: BlogFrontmatter;
  content: string;
} | null {
  const filePath = path.join(BLOGS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    frontmatter: {
      title: data.title ?? slug,
      date: data.date ?? "",
      summary: data.summary ?? "",
    },
    content,
  };
}
