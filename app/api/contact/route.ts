import { NextRequest, NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// ── Upstash Rate Limiter ─────────────────────────────────────────────────────
const ratelimit = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(3, "30 m"), // 30 min mein max 3 requests
      analytics: true,
});

export async function POST(req: NextRequest) {
      const ip =
            req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
            "anonymous";

      // Rate limit check
      const { success } = await ratelimit.limit(ip);
      if (!success) {
            return NextResponse.json(
                  { error: "Too many requests. Try again later." },
                  { status: 429 },
            );
      }

      const { name, email, message } = await req.json();

      // Validation
      if (!name?.trim() || !email?.trim() || !message?.trim()) {
            return NextResponse.json(
                  { error: "All fields are required." },
                  { status: 400 },
            );
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
            return NextResponse.json(
                  { error: "Please enter a valid email address." },
                  { status: 400 },
            );
      }

      const token = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (!token || !chatId) {
            console.error("Telegram env variables missing!");
            return NextResponse.json(
                  { error: "Server config error." },
                  { status: 500 },
            );
      }

      const text = `
📬 *New Portfolio Message*

👤 *Name:* ${name}
📧 *Email:* ${email}
💬 *Message:* ${message}

🌐 *From IP:* ${ip}
      `.trim();

      const telegramRes = await fetch(
            `https://api.telegram.org/bot${token}/sendMessage`,
            {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                        chat_id: chatId,
                        text,
                        parse_mode: "Markdown",
                  }),
            },
      );

      if (!telegramRes.ok) {
            const err = await telegramRes.json();
            console.error("Telegram error:", err);
            return NextResponse.json(
                  { error: "Message send nahi hua, dobara try karo." },
                  { status: 500 },
            );
      }

      return NextResponse.json({ success: true }, { status: 200 });
}
