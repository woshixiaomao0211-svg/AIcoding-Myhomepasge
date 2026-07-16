import Hero from "@/components/hero";
import Skills from "@/components/skills";
import Services from "@/components/services";
import Cases from "@/components/cases";
import Books from "@/components/books";

export default function Home() {
  return (
    <main>
      <Hero />

      <Skills />

      <Services />

      <Cases />

      <Books />

      {/* 评价区 */}
      <section
        id="reviews"
        className="min-h-screen flex items-center justify-center bg-muted/50"
      >
        <h2 className="text-3xl font-bold text-foreground">评价 (Reviews)</h2>
      </section>
    </main>
  );
}
