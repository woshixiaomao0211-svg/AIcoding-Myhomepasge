"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

interface Props {
  posts: BlogPost[];
}

const POSTS_PER_PAGE = 6;

export default function BlogList({ posts }: Props) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // 搜索过滤
  const filtered = useMemo(() => {
    if (!search.trim()) return posts;
    const keyword = search.toLowerCase();
    return posts.filter(
      (p) =>
        p.frontmatter.title.toLowerCase().includes(keyword) ||
        p.frontmatter.summary.toLowerCase().includes(keyword)
    );
  }, [posts, search]);

  // 分页
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  return (
    <div>
      {/* 搜索框 */}
      <div className="mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="搜索文章…"
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      {/* 文章列表 */}
      {paged.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">
          没有找到匹配的文章。
        </p>
      ) : (
        <div className="space-y-6">
          {paged.map((post) => (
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

      {/* 分页器 */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            上一页
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                n === safePage
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:bg-accent"
              }`}
            >
              {n}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            className="rounded-lg border border-border px-3 py-1.5 text-sm text-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            下一页
          </button>
        </div>
      )}
    </div>
  );
}
