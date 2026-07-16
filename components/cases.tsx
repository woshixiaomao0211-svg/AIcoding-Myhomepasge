import Image from "next/image";

const cases = [
  {
    name: "某餐饮品牌官网",
    desc: "为本地连锁餐厅开发的品牌展示网站",
    img: "/cases/case-restaurant.jpg",
  },
  {
    name: "团队协作桌面工具",
    desc: "任务看板、文件共享、即时通讯，支持 Windows/macOS/Linux",
    img: "/cases/case-desktop.jpg",
  },
  {
    name: "SmartTab AI 网页助手",
    desc: "Chrome 插件，选中即翻译、一键总结、智能问答",
    img: "/cases/case-extension.jpg",
  },
  {
    name: "智慧出行鸿蒙 App",
    desc: "路线规划、实时公交、多设备协同",
    img: "/cases/case-harmonyos.jpg",
  },
  {
    name: "生活记账 App",
    desc: "收支记录、分类统计、预算管理（Android / iOS / 微信小程序 / 抖音小程序 四端覆盖）",
    img: "/cases/case-mobile.jpg",
  },
  {
    name: "OpenClaw AI 助手",
    desc: "基于 OpenClaw 的智能助手，本地运行，隐私优先",
    img: "/cases/case-openclaw.jpg",
  },
];

export default function Cases() {
  return (
    <section id="cases" className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        {/* 标题 */}
        <h2 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
          项目案例
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          用作品说话，每一个项目都用心交付
        </p>

        {/* 案例卡片 */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <div
              key={c.name}
              className="group flex flex-col rounded-2xl bg-white shadow-md shadow-foreground/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-foreground/10 cursor-default overflow-hidden"
            >
              {/* 案例截图 */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={c.img}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* 案例信息 */}
              <div className="flex flex-col gap-1.5 px-5 py-5">
                <h3 className="text-lg font-bold text-foreground">{c.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
