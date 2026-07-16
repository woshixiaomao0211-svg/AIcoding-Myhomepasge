import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0c0a3e] via-[#1a1452] to-[#2d1b69]"
    >
      {/* 背景星云光斑 */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5B6AF0] rounded-full blur-[128px]"
          style={{ animation: "breathe 4s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#8B5CF6] rounded-full blur-[128px]"
          style={{ animation: "breathe 4s ease-in-out 1.5s infinite" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#6366f1] rounded-full blur-[96px]"
          style={{ animation: "breathe 4s ease-in-out 3s infinite" }}
        />
      </div>

      {/* 内容区 */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-4 text-center">
        {/* 头像 */}
        <div
          className="opacity-0"
          style={{
            animation: "fade-in-up 0.7s ease-out forwards",
          }}
        >
          <div
            className="relative w-48 h-48 rounded-full p-[3px]"
            style={{ animation: "float 6s ease-in-out infinite" }}
          >
            {/* 发光光环 */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#5B6AF0] via-[#8B5CF6] to-[#5B6AF0] animate-spin-slow" />
            {/* 头像图片 */}
            <Image
              src="/avatar/me.png"
              alt="头像"
              width={192}
              height={192}
              className="relative rounded-full object-cover border-[3px] border-transparent bg-[#1a1452]"
            />
          </div>
        </div>

        {/* 名字 */}
        <h1
          className="text-4xl sm:text-5xl font-extrabold tracking-tight opacity-0 bg-gradient-to-r from-white via-[#cbd5e1] to-[#93c5fd] bg-clip-text text-transparent"
          style={{
            animation: "fade-in-up 0.7s ease-out 0.2s forwards",
          }}
        >
          yiy的品牌站
        </h1>

        {/* 一句话介绍 */}
        <p
          className="text-lg sm:text-xl text-[#93c5fd]/70 max-w-md opacity-0"
          style={{
            animation: "fade-in-up 0.7s ease-out 0.4s forwards",
          }}
        >
          专注软件开发和培训，帮你把想法变成产品
        </p>
      </div>
    </section>
  );
}
