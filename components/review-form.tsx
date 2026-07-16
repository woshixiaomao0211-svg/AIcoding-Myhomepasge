"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { supabase } from "@/lib/supabase";

const STORAGE_KEY = "mb-review-submitted";

export default function ReviewForm() {
  const [mounted, setMounted] = useState(false);
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [content, setContent] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    setMounted(true);
    if (localStorage.getItem(STORAGE_KEY)) {
      setAlreadySubmitted(true);
    }
  }, []);

  // ── Validation ──────────────────────────────────────────────────
  function validate(): boolean {
    const errs: Record<string, string> = {};
    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 20) {
      errs.name = "请输入姓名（2-20个字）";
    }
    if (rating < 1 || rating > 5) {
      errs.rating = "请选择评分";
    }
    const trimmedContent = content.trim();
    if (!trimmedContent || trimmedContent.length < 10 || trimmedContent.length > 500) {
      errs.content = "评价内容需 10-500 个字";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  // ── Submit ──────────────────────────────────────────────────────
  async function handleSubmit() {
    if (!validate()) return;

    setLoading(true);
    setStatus("idle");
    setErrors({});

    const { error } = await supabase.from("reviews").insert({
      name: name.trim(),
      rating,
      content: content.trim(),
      // approved 不传，由数据库默认值 false 控制，需后台审核后才对外显示
    });

    if (error) {
      console.error("Review submit error:", error);
      setStatus("error");
      setLoading(false);
    } else {
      setStatus("success");
      localStorage.setItem(STORAGE_KEY, "1");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  }

  // ── SSR guard ───────────────────────────────────────────────────
  if (!mounted) return null;

  // ── Already submitted state ─────────────────────────────────────
  if (alreadySubmitted) {
    return (
      <div className="rounded-2xl bg-white shadow-md shadow-foreground/5">
        <div className="h-1.5 rounded-t-2xl bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6]" />
        <div className="flex flex-col items-center gap-3 px-8 py-16 text-center">
          <span className="text-4xl">💚</span>
          <p className="text-lg font-semibold text-foreground">
            感谢你的评价！
          </p>
          <p className="text-sm text-muted-foreground">
            你已经提交过评价了
          </p>
        </div>
      </div>
    );
  }

  // ── Success state ───────────────────────────────────────────────
  if (status === "success") {
    return (
      <div className="rounded-2xl bg-white shadow-md shadow-foreground/5">
        <div className="h-1.5 rounded-t-2xl bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6]" />
        <div className="flex flex-col items-center gap-3 px-8 py-16 text-center">
          <span className="text-4xl">✅</span>
          <p className="text-lg font-semibold text-green-600">
            评价提交成功！
          </p>
        </div>
      </div>
    );
  }

  // ── Form ────────────────────────────────────────────────────────
  return (
    <div className="rounded-2xl bg-white shadow-md shadow-foreground/5">
      {/* 顶部渐变装饰线 */}
      <div className="h-1.5 rounded-t-2xl bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6]" />

      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <h3 className="text-xl font-bold text-foreground">留下你的评价</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          你的反馈对我很重要，所有评价需审核后显示
        </p>

        <div className="mt-8 space-y-6">
          {/* ── 姓名 ──────────────────────────────────────────── */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              姓名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: "" }));
              }}
              placeholder="你的名字"
              maxLength={20}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all ${
                errors.name
                  ? "border-red-400 focus:ring-2 focus:ring-red-400/20 focus:border-red-400"
                  : "border-border focus:ring-2 focus:ring-[#5B6AF0]/20 focus:border-[#5B6AF0]/50"
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          {/* ── 评分 ──────────────────────────────────────────── */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              评分 <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= (hoverRating || rating);
                return (
                  <button
                    key={star}
                    type="button"
                    className="rounded p-0.5 transition-transform hover:scale-110 focus:outline-none"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => {
                      setRating(star);
                      if (errors.rating) setErrors((p) => ({ ...p, rating: "" }));
                    }}
                    aria-label={`${star} 星`}
                  >
                    <Star
                      className={`h-8 w-8 transition-colors ${
                        filled
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300 hover:text-yellow-300"
                      }`}
                    />
                  </button>
                );
              })}
              {rating > 0 && (
                <span className="ml-2 text-sm font-medium text-yellow-500">
                  {rating} 分
                </span>
              )}
            </div>
            {errors.rating && (
              <p className="mt-1.5 text-sm text-red-500">{errors.rating}</p>
            )}
          </div>

          {/* ── 评价内容 ──────────────────────────────────────── */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              评价内容 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <textarea
                value={content}
                onChange={(e) => {
                  if (e.target.value.length <= 500) {
                    setContent(e.target.value);
                    if (errors.content) setErrors((p) => ({ ...p, content: "" }));
                  }
                }}
                placeholder="请分享你的真实体验（至少 10 个字）..."
                rows={5}
                className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all ${
                  errors.content
                    ? "border-red-400 focus:ring-2 focus:ring-red-400/20 focus:border-red-400"
                    : "border-border focus:ring-2 focus:ring-[#5B6AF0]/20 focus:border-[#5B6AF0]/50"
                }`}
              />
              <span
                className={`absolute bottom-3 right-4 text-xs ${
                  content.length > 450
                    ? "text-orange-500"
                    : "text-muted-foreground"
                }`}
              >
                {content.length}/500
              </span>
            </div>
            {errors.content && (
              <p className="mt-1.5 text-sm text-red-500">{errors.content}</p>
            )}
          </div>

          {/* ── Error banner ──────────────────────────────────── */}
          {status === "error" && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              提交失败，请重试
            </div>
          )}

          {/* ── 提交按钮 ──────────────────────────────────────── */}
          <button
            type="button"
            disabled={loading}
            onClick={handleSubmit}
            className={`w-full rounded-xl bg-gradient-to-r from-[#5B6AF0] to-[#8B5CF6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#5B6AF0]/25 transition-all ${
              loading
                ? "cursor-not-allowed opacity-70"
                : "hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#5B6AF0]/35 active:translate-y-0"
            }`}
          >
            {loading ? "提交中..." : "提交评价"}
          </button>
        </div>
      </div>
    </div>
  );
}
