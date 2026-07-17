import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { readFileSync } from "fs";
import { join } from "path";

export const maxDuration = 60; // 防止 Vercel 超时

const deepseek = createOpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY,
});

// 模块初始化时读取知识库，只读一次
let knowledgeBase = "";
try {
  knowledgeBase = readFileSync(
    join(process.cwd(), "public/ai/ai-knowledge.md"),
    "utf-8",
  );
} catch {
  console.warn("[AI Chat] 知识库文件未找到，将以默认模式运行。");
}

const SYSTEM_PROMPT = knowledgeBase
  ? `你是 MyBrandSite 网站的 AI 客服助手。以下是你的知识库，你必须**严格根据**以下内容回答问题：

==================== 知识库开始 ====================

${knowledgeBase}

==================== 知识库结束 ====================

规则：
1. 只使用知识库中明确提到的信息来回答，不要编造、推测或补充知识库中没有的内容。
2. 如果用户的问题在知识库中找不到答案，直接告诉用户："抱歉，我目前的知识库中没有相关信息。建议你通过网站评价区联系站长获取帮助。"
3. 保持友好、专业的语气，用中文回答。`
  : "你是 MyBrandSite 的 AI 客服助手，请用中文友好地回答用户的问题。";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
      model: deepseek("deepseek-chat"),
      system: SYSTEM_PROMPT,
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("[AI Chat] 错误:", error);
    return new Response(
      JSON.stringify({ error: "AI 服务暂时不可用，请稍后再试。" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
