import Image from "next/image";

const books = [
  {
    title: "图解仓颉编程：基础篇",
    cover: "/books/book-cangjie-tujie1.png",
    link: "https://www.epubit.com/bookDetails?id=UB88c66222d7866",
  },
  {
    title: "图解仓颉编程：高级篇",
    cover: "/books/book-cangjie-tujie2.png",
    link: "https://www.epubit.com/bookDetails?id=UB88c6694b7a67f",
  },
  {
    title: "仓颉编程快速上手",
    cover: "/books/book-cangjie-kuaisu.png",
    link: "https://www.epubit.com/bookDetails?id=UB88c64805b0439",
  },
  {
    title: "鸿蒙原生应用开发：ArkTS语言快速上手",
    cover: "/books/book-harmonyos-kuaisu.png",
    link: "https://www.epubit.com/bookDetails?id=UB88c64fabd7daf",
  },
  {
    title: "鸿蒙应用开发实战",
    cover: "/books/book-harmonyos-shizhan.png",
    link: "https://www.epubit.com/bookDetails?id=UB7812f8a7377b2",
  },
];

export default function Books() {
  return (
    <section id="books" className="bg-[#f0f2f7]">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        {/* 标题 */}
        <h2 className="text-center text-3xl sm:text-4xl font-bold text-foreground">
          图书展示
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          技术沉淀，用文字传递知识
        </p>

        {/* 图书卡片 */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {books.map((book) => (
            <a
              key={book.title}
              href={book.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3"
            >
              {/* 封面容器 */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-border/60 bg-white p-3 transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-xl">
                {/* 封面图片 */}
                <div className="relative w-full h-full overflow-hidden rounded-lg">
                  <Image
                    src={book.cover}
                    alt={book.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />

                  {/* hover 遮罩 + 购买按钮 */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/40 rounded-lg">
                    <span className="rounded-full bg-white/90 px-5 py-2 text-sm font-semibold text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
                      点击购买
                    </span>
                  </div>
                </div>
              </div>

              {/* 书名 */}
              <h3 className="text-sm font-medium text-foreground text-center leading-snug transition-colors duration-300 group-hover:text-primary line-clamp-2">
                {book.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
