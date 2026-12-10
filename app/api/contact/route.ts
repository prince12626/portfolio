import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "anonymous";

  const { name, email, message } = await req.json();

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

  const text = `
📬 *New Portfolio Message*

👤 *Name:* ${name}
📧 *Email:* ${email}
💬 *Message:* ${message}

🌐 *From IP:* ${ip}
      `.trim();
  const res = await fetch(
    "https://n8n.princechaurasiya.in/webhook-test/a2532548-6d9d-4598-a01c-efed3ed27fcb",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    },
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 },
    );
  }
  return NextResponse.json({ success: true }, { status: 200 });
}
