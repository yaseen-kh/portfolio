import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Message } from "@/models/Message";

export const dynamic = "force-dynamic";

export default async function Messages() {
  await requireAdmin();
  await connectDB();
  const list = await Message.find().sort({ createdAt: -1 }).limit(200).lean();
  return (
    <>
      <h1>Messages <small>({list.length})</small></h1>
      {list.length === 0 ? (
        <p className="adm-muted">No messages yet.</p>
      ) : (
        <table className="adm-table">
          <thead><tr><th>From</th><th>Subject</th><th>Received</th></tr></thead>
          <tbody>
            {list.map((m) => (
              <tr key={String(m._id)} className={m.read ? "" : "unread"}>
                <td><Link href={`/y-admin/messages/${m._id}`}>{m.name}</Link><div className="adm-muted">{m.email}</div></td>
                <td>{m.subject || <span className="adm-muted">(no subject)</span>}</td>
                <td className="adm-muted">{new Date(m.createdAt).toLocaleString("en-GB")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
