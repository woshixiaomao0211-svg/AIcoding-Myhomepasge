const skills = [
  { emoji: "🤖", label: "AI 开发" },
  { emoji: "🎨", label: "产品设计" },
  { emoji: "📱", label: "鸿蒙开发" },
  { emoji: "🌐", label: "网站开发" },
  { emoji: "📲", label: "小程序开发" },
  { emoji: "🏗️", label: "架构设计" },
  { emoji: "⚡", label: "性能优化" },
  { emoji: "🎓", label: "技术培训" },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
        {/* 标题 */}
        <h2 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
          技能专长
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          多年积累，全栈覆盖
        </p>

        {/* 技能标签 */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {skills.map((skill) => (
            <div
              key={skill.label}
              className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-6 py-3 text-lg font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-[#5B6AF0] hover:to-[#8B5CF6] hover:text-white hover:border-transparent cursor-default"
            >
              <span className="text-xl transition-transform duration-300 group-hover:scale-110 inline-block">
                {skill.emoji}
              </span>
              <span>{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
