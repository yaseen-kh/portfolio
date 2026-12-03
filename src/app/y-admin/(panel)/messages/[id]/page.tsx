import Link from "next/link";
import { notFound } from "next/navigation";
import mongoose from "mongoose";
import { requireAdmin } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Message } from "@/models/Message";

export const dynamic = "force-dynamic";

export default async function MessageDetail({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();
  await connectDB();
  const m = await Message.findByIdAndUpdate(id, { read: true }).lean();
  if (!m) notFound();
  return (
    <>
      <p><Link href="/y-admin/messages">&larr; All messages</Link></p>
      <h1>{m.subject || "(no subject)"}</h1>
      <dl className="adm-dl">
        <dt>Name</dt><dd>{m.name}</dd>
        <dt>Email</dt><dd><a href={`mailto:${m.email}`}>{m.email}</a></dd>
        <dt>Received</dt><dd>{new Date(m.createdAt).toLocaleString("en-GB")}</dd>
      </dl>
      <div className="adm-box" style={{ whiteSpace: "pre-wrap" }}>{m.message}</div>
    </>
  );
}
