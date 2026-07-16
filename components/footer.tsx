"use client";

import { useState, useEffect } from "react";

export default function Footer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-[#0d1117]">
      {/* 版权信息 */}
      <div className="mx-auto max-w-6xl px-6 py-10 text-center">
        <p className="text-sm text-white/25">
          &copy; 2026 MyBrandSite. All rights reserved.
        </p>
      </div>

      {/* 返回顶部按钮 */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] text-white shadow-lg shadow-[#5B6AF0]/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-[#5B6AF0]/40 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="返回顶部"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="20" x2="12" y2="4" />
          <polyline points="6 10 12 4 18 10" />
        </svg>
      </button>
    </footer>
  );
}
