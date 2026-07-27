"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { label: "首页", href: "#hero" },
  { label: "技能", href: "#skills" },
  { label: "服务", href: "#services" },
  { label: "案例", href: "#cases" },
  { label: "图书", href: "#books" },
  { label: "评价", href: "#reviews" },
  { label: "博客", href: "#blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setOpen(false);

    if (isHome) {
      // 在首页：平滑滚动到对应区块
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // 不在首页：跳转到首页 + 锚点
      router.push("/" + href);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#e8edf5]/80 backdrop-blur-lg border-b border-[#d0d9e8] ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between px-6 h-16">
        {/* 左侧：网站名称 */}
        <a
          href={isHome ? "#hero" : "/#hero"}
          onClick={(e) => {
            e.preventDefault();
            handleClick("#hero");
          }}
          className="text-xl font-bold tracking-tight bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] bg-clip-text text-transparent"
        >
          MyBrandSite
        </a>

        {/* 桌面端：导航链接 */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={isHome ? link.href : "/" + link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 移动端：汉堡按钮 */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden z-10 p-2 text-foreground"
          aria-label={open ? "关闭菜单" : "打开菜单"}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* 移动端：展开菜单 */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col px-6 pb-4 border-t border-border bg-background/70 backdrop-blur-lg">
          {links.map((link) => (
            <li key={link.href} className="border-b border-border/50 last:border-b-0">
              <a
                href={isHome ? link.href : "/" + link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className="block py-3 text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
