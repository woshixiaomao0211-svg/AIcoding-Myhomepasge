"use client";

import { useChat } from "ai/react";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

export default function AiChat() {
  const [open, setOpen] = useState(false);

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
    onError: () => {
      // 错误由 error 状态统一处理，这里静默捕获防止未处理异常
    },
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 打开面板时自动聚焦输入框
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    handleSubmit(e);
  };

  return (
    <>
      {/* ── 浮动按钮 ──────────────────────────────────────── */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "关闭 AI 客服" : "打开 AI 客服"}
        className={`fixed bottom-[5rem] right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          open
            ? "bg-gray-600 text-white hover:bg-gray-700"
            : "bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] text-white"
        }`}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>

      {/* ── 聊天面板 ──────────────────────────────────────── */}
      {open && (
        <div className="fixed bottom-[8.5rem] right-6 z-50 flex w-[380px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-[#d0d9e8] bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900 sm:w-[420px]">
          {/* 头部 */}
          <div className="flex items-center gap-3 border-b border-[#d0d9e8] bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] px-5 py-4 dark:border-gray-700">
            <MessageCircle size={20} className="text-white" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-white">AI 客服</h3>
              <p className="text-xs text-white/70">
                {isLoading ? "正在输入..." : "在线"}
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
              aria-label="关闭"
            >
              <X size={18} />
            </button>
          </div>

          {/* 消息区 */}
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4" style={{ maxHeight: "360px" }}>
            {messages.length === 0 && (
              <div className="text-center text-sm text-muted-foreground py-8">
                <MessageCircle size={32} className="mx-auto mb-2 text-[#5B6AF0]/40" />
                <p>你好！我是 AI 客服助手 👋</p>
                <p className="mt-1 text-xs">有什么可以帮助你的吗？</p>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] text-white"
                      : "bg-[#f0f2f8] text-foreground dark:bg-gray-800 dark:text-gray-100"
                  }`}
                >
                  {/* 打字机效果：AI 消息在加载中显示闪烁光标 */}
                  {msg.content}
                  {isLoading &&
                    msg.role === "assistant" &&
                    msg === messages[messages.length - 1] && (
                      <span className="inline-block w-0.5 h-4 ml-0.5 bg-current animate-pulse align-middle" />
                    )}
                </div>
              </div>
            ))}

            {/* 错误提示 */}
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
            onSubmit={onSubmit}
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
      )}
    </>
  );
}
