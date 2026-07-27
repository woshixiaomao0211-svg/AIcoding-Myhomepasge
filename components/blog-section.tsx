import { getAllPosts } from "@/lib/blog";
import Link from "next/link";

export default function BlogSection() {
  const posts = getAllPosts();

  return (
    <section id="blog" className="bg-[#f0f2f7]">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        {/* 标题 */}
        <h2 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
          技术博客
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          记录技术成长每一步
        </p>

        {/* 文章卡片 */}
        {posts.length === 0 ? (
          <p className="mt-12 text-center text-muted-foreground">暂无文章</p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-xl border border-border/60 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* 标题 */}
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {post.frontmatter.title}
                </h3>

                {/* 日期 */}
                {post.frontmatter.date && (
                  <time
                    dateTime={post.frontmatter.date}
                    className="mt-2 text-sm text-muted-foreground"
                  >
                    {post.frontmatter.date}
                  </time>
                )}

                {/* 摘要 */}
                {post.frontmatter.summary && (
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {post.frontmatter.summary}
                  </p>
                )}

                {/* 阅读链接 */}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  阅读文章 →
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
