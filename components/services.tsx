const services = [
  {
    emoji: "🖥️",
    name: "软件开发",
    desc: "企业官网、移动 App、小程序、桌面应用，从需求到上线全流程交付",
    gradient: "from-[#5B6AF0] to-[#6366f1]", // 蓝色
  },
  {
    emoji: "🎓",
    name: "软件培训",
    desc: "AI 编程、全栈开发、团队技术培训，零基础也能快速上手",
    gradient: "from-[#8B5CF6] to-[#a78bfa]", // 紫色
  },
  {
    emoji: "💡",
    name: "技术咨询",
    desc: "架构设计、技术选型、性能优化，一对一解决技术难题",
    gradient: "from-[#f97316] to-[#fb923c]", // 橙色
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f0f2f7]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        {/* 标题 */}
        <h2 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
          我的服务
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          专业可靠，让你的想法落地
        </p>

        {/* 服务卡片 */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.name}
              className="group flex flex-col rounded-2xl bg-white shadow-md shadow-foreground/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-foreground/10 cursor-default"
            >
              {/* 顶部彩色渐变条 */}
              <div
                className={`h-1.5 rounded-t-2xl bg-gradient-to-r ${s.gradient}`}
              />

              {/* 卡片内容 */}
              <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
                <span className="text-5xl transition-transform duration-500 group-hover:scale-110 inline-block">
                  {s.emoji}
                </span>
                <h3 className="text-xl font-bold text-foreground">{s.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
