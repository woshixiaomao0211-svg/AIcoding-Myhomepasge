"use client";

import { useChat } from "ai/react";
import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Send, Loader2 } from "lucide-react";

/* ── SVG 图标 ──────────────────────────────────────────── */

function ChatBubbleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function CloseIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ArrowUpIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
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
  );
}

/* ── 单个悬浮按钮（含左侧悬停提示） ────────────────────── */

function FloatButton({
  label,
  onClick,
  hidden = false,
  className = "",
  children,
}: {
  label: string;
  onClick: () => void;
  hidden?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`group relative flex items-center justify-end transition-all duration-300 ${
        hidden ? "opacity-0 translate-y-4 pointer-events-none" : ""
      }`}
    >
      {/* 提示文字 — 左侧出现 */}
      <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-800 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-all duration-200 group-hover:opacity-100 dark:bg-gray-700 pointer-events-none">
        {label}
      </span>
      <button
        onClick={onClick}
        aria-label={label}
        disabled={hidden}
        className={`flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${className}`}
      >
        {children}
      </button>
    </div>
  );
}

/* ── 微信二维码卡片 ────────────────────────────────────── */

function WechatCard() {
  return (
    <div className="absolute right-0 bottom-full mb-3 z-50 w-56 rounded-2xl border border-[#d0d9e8] bg-white p-4 shadow-2xl dark:border-gray-700 dark:bg-gray-900">
      <p className="text-center text-sm font-medium text-foreground mb-3">
        微信：99157935
      </p>
      <Image
        src="/weixin/weixin-qr.png"
        alt="微信二维码"
        width={160}
        height={160}
        className="mx-auto rounded-xl"
      />
    </div>
  );
}

/* ── AI 聊天面板 ───────────────────────────────────────── */

function ChatPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
    reload,
  } = useChat({
    api: "/api/chat",
    onError: () => {},
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed bottom-[12rem] right-6 z-50 flex w-[380px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-[#d0d9e8] bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900 sm:w-[420px]">
      {/* 头部 */}
      <div className="flex items-center gap-3 border-b border-[#d0d9e8] bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] px-5 py-4 dark:border-gray-700">
        <ChatBubbleIcon size={20} />
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-white">AI 客服</h3>
          <p className="text-xs text-white/70">
            {isLoading ? "正在输入..." : "在线"}
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
          aria-label="关闭"
        >
          <CloseIcon size={18} />
        </button>
      </div>

      {/* 消息区 */}
      <div
        className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
        style={{ maxHeight: "360px" }}
      >
        {messages.length === 0 && (
          <div className="text-center text-sm text-muted-foreground py-8">
            <ChatBubbleIcon size={32} />
            <p className="mt-2">你好！我是 AI 客服助手 👋</p>
            <p className="mt-1 text-xs">有什么可以帮助你的吗？</p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] text-white"
                  : "bg-[#f0f2f8] text-foreground dark:bg-gray-800 dark:text-gray-100"
              }`}
            >
              {msg.content}
              {isLoading &&
                msg.role === "assistant" &&
                msg === messages[messages.length - 1] && (
                  <span className="inline-block w-0.5 h-4 ml-0.5 bg-current animate-pulse align-middle" />
                )}
            </div>
          </div>
        ))}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-center dark:border-red-800 dark:bg-red-950">
            <p className="text-sm text-red-600 dark:text-red-400">
              AI 服务暂时不可用，请稍后再试。
            </p>
            <button
              onClick={() => reload()}
              className="mt-2 text-xs font-medium text-red-500 underline underline-offset-2 hover:text-red-600"
            >
              点击重试
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 输入区 */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#d0d9e8] px-4 py-3 dark:border-gray-700"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={handleInputChange}
          placeholder="输入你的问题..."
          disabled={isLoading}
          className="flex-1 rounded-xl border border-[#d0d9e8] bg-[#f5f7fb] px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-[#5B6AF0]/50 focus:ring-2 focus:ring-[#5B6AF0]/20 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] text-white transition-all hover:opacity-90 disabled:opacity-40"
          aria-label="发送"
        >
          {isLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}
        </button>
      </form>
    </div>
  );
}

/* ── 主入口：悬浮按钮区 ────────────────────────────────── */

export default function FloatingButtons() {
  const [chatOpen, setChatOpen] = useState(false);
  const [wechatOpen, setWechatOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const wechatRef = useRef<HTMLDivElement>(null);

  // 滚动监听
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 点击外部关闭微信卡片
  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (wechatRef.current && !wechatRef.current.contains(e.target as Node)) {
      setWechatOpen(false);
    }
  }, []);

  useEffect(() => {
    if (wechatOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [wechatOpen, handleClickOutside]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* ── 聊天面板 ──────────────────────────────────────── */}
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />

      {/* ── 按钮组（从下到上：返回顶部 → AI 助手 → 微信） ─── */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col-reverse items-end gap-3">
        {/* 微信（最顶） */}
        <div ref={wechatRef} className="relative">
          {wechatOpen && <WechatCard />}
          <div className="group relative flex items-center justify-end">
            <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-800 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-all duration-200 group-hover:opacity-100 dark:bg-gray-700 pointer-events-none">
              微信联系
            </span>
            <button
              onClick={() => setWechatOpen(!wechatOpen)}
              aria-label="微信联系"
              className="flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 overflow-hidden bg-white"
            >
              <Image
                src="/weixin/weixin-logo.png"
                alt="微信"
                width={44}
                height={44}
                className="h-full w-full rounded-full object-cover"
              />
            </button>
          </div>
        </div>

        {/* AI 助手（中间） */}
        <FloatButton
          label="AI 助手"
          onClick={() => setChatOpen(!chatOpen)}
          className={
            chatOpen
              ? "bg-gray-600 text-white hover:bg-gray-700"
              : "bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] text-white"
          }
        >
          {chatOpen ? <CloseIcon size={20} /> : <ChatBubbleIcon size={20} />}
        </FloatButton>

        {/* 返回顶部（最底） */}
        <FloatButton
          label="返回顶部"
          onClick={scrollToTop}
          hidden={!showBackToTop}
          className="bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] text-white shadow-lg shadow-[#5B6AF0]/30"
        >
          <ArrowUpIcon size={20} />
        </FloatButton>
      </div>
    </>
  );
}
