import Hero from "@/components/hero";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* 技能区 */}
      <section
        id="skills"
        className="min-h-screen flex items-center justify-center bg-muted/50"
      >
        <h2 className="text-3xl font-bold text-foreground">技能 (Skills)</h2>
      </section>

      {/* 服务区 */}
      <section
        id="services"
        className="min-h-screen flex items-center justify-center bg-background"
      >
        <h2 className="text-3xl font-bold text-foreground">服务 (Services)</h2>
      </section>

      {/* 案例区 */}
      <section
        id="cases"
        className="min-h-screen flex items-center justify-center bg-muted/50"
      >
        <h2 className="text-3xl font-bold text-foreground">案例 (Cases)</h2>
      </section>

      {/* 图书区 */}
      <section
        id="books"
        className="min-h-screen flex items-center justify-center bg-background"
      >
        <h2 className="text-3xl font-bold text-foreground">图书 (Books)</h2>
      </section>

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
