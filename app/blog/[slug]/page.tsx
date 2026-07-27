import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

/** 静态生成所有文章页面 */
export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

/** 动态生成页面元数据 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return { title: "文章未找到" };
  }
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.summary,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
      {/* 返回链接 */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        ← 返回博客列表
      </Link>

      {/* 文章头部 */}
      <header className="mt-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          {post.frontmatter.title}
        </h1>
        {post.frontmatter.date && (
          <time
            dateTime={post.frontmatter.date}
            className="mt-3 inline-block text-muted-foreground"
          >
            {post.frontmatter.date}
          </time>
        )}
      </header>

      {/* 文章正文 */}
      <div className="mt-12 prose prose-neutral dark:prose-invert max-w-none">
        <MDXRemote source={post.content} />
      </div>

      {/* 底部导航 */}
      <div className="mt-16 border-t border-border pt-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← 返回博客列表
        </Link>
      </div>
    </main>
  );
}
