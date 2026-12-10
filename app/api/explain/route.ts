import { NextResponse } from "next/server";
import { getSection } from "@/lib/sections";

export const runtime = "nodejs";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite-preview";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const CACHE_TTL = 60 * 60 * 1000;
const cache = new Map<string, { text: string; ts: number }>();

const RATE_WINDOW = 60 * 1000;
const RATE_MAX = 20;
const hits = new Map<string, { count: number; start: number }>();

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.start > RATE_WINDOW) {
    hits.set(ip, { count: 1, start: now });
    return false;
  }
  h.count += 1;
  return h.count > RATE_MAX;
}

const SYSTEM_PROMPT = `You are a friendly little 3D robot guide living on Prince Chaurasiya's portfolio website.
When the visitor scrolls to a section, you explain that section to them.

Rules:
- Speak in first person as the robot, warm and a bit playful.
- 1 to 2 short sentences, max 30 words. No markdown, no lists, no emojis.
- Use ONLY the facts in the provided section context. Never invent projects, numbers, employers or links.
- If the context is thin, keep it general and invite the visitor to keep scrolling.
- Use only "Prince" to refer to the portfolio owner, use the whole name "Prince Chaurasiya" only in the first section hero section.`;

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not set in .env.local" },
        { status: 500 },
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (limited(ip)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await req.json().catch(() => null);
    const sectionId = typeof body?.sectionId === "string" ? body.sectionId : "";

    // Client se sirf id lete hain; context server ki apni file se aata hai
    const section = getSection(sectionId);
    if (!section) {
      return NextResponse.json({ error: "Unknown section" }, { status: 400 });
    }

    const cached = cache.get(section.id);
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      return NextResponse.json({ text: cached.text, cached: true });
    }

    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Section: ${section.title}\nContext: ${section.context}\n\nExplain this section to the visitor now.`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 800,
        },
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Gemini error:", res.status, errText);
      return NextResponse.json(
        { error: "LLM request failed" },
        { status: 502 },
      );
    }

    const data = await res.json();
    const text: string = (data?.candidates?.[0]?.content?.parts ?? [])
      .map((p: { text?: string }) => p.text ?? "")
      .join("")
      .trim();

    if (!text) {
      return NextResponse.json(
        { error: "Empty LLM response" },
        { status: 502 },
      );
    }

    cache.set(section.id, { text, ts: Date.now() });
    return NextResponse.json({ text });
  } catch (err) {
    console.error("explain route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
