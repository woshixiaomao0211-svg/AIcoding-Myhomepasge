import Hero from "@/components/hero";
import Skills from "@/components/skills";
import Services from "@/components/services";
import Cases from "@/components/cases";
import Books from "@/components/books";
import ReviewList from "@/components/review-list";
import ReviewForm from "@/components/review-form";
import BlogSection from "@/components/blog-section";

export default function Home() {
  return (
    <main>
      <Hero />

      <Skills />

      <Services />

      <Cases />

      <Books />

      {/* 评价区 */}
      <section id="reviews" className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
          {/* ── 评价列表 ──────────────────────────────────────── */}
          <div>
            <h2 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
              客户评价
            </h2>
            <p className="mt-3 text-center text-muted-foreground">
              听听合作过的客户怎么说
            </p>
            <div className="mt-12">
              <ReviewList />
            </div>
          </div>

          {/* ── 评价表单 ──────────────────────────────────────── */}
          <div className="mt-20 border-t border-border pt-20">
            <h2 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
              留下你的评价
            </h2>
            <p className="mt-3 text-center text-muted-foreground">
              你的反馈对我很重要
            </p>
            <div className="mt-12">
              <ReviewForm />
            </div>
          </div>
        </div>
      </section>

      <BlogSection />
    </main>
  );
}
