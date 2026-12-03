import { NextResponse } from "next/server";
import { connectDB, hasDb } from "@/lib/mongodb";
import { Message } from "@/models/Message";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot

  const s = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
  const name = s(b.name, 120);
  const email = s(b.email, 200);
  const subject = s(b.subject, 200);
  const message = s(b.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "Please fill in name, a valid email and a message." }, { status: 400 });
  if (!hasDb())
    return NextResponse.json({ error: "Messaging is temporarily unavailable. Please email me directly." }, { status: 503 });

  try {
    await connectDB();
    await Message.create({ name, email, subject, message });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact]", (e as Error).message);
    return NextResponse.json({ error: "Could not send your message. Please email me directly." }, { status: 500 });
  }
}
