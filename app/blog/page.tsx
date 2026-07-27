import { getAllPosts } from "@/lib/blog";
import Link from "next/link";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
      <h1 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
        博客
      </h1>
      <p className="mt-3 text-center text-muted-foreground">
        记录我的技术思考与分享
      </p>

      {posts.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">
          还没有文章，敬请期待。
        </p>
      ) : (
        <div className="mt-12 space-y-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <Link href={`/blog/${post.slug}`} className="group">
                <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {post.frontmatter.title}
                </h2>
                {post.frontmatter.date && (
                  <time
                    dateTime={post.frontmatter.date}
                    className="mt-2 inline-block text-sm text-muted-foreground"
                  >
                    {post.frontmatter.date}
                  </time>
                )}
                {post.frontmatter.summary && (
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {post.frontmatter.summary}
                  </p>
                )}
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
