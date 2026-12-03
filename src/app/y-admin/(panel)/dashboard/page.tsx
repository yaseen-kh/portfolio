import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Message } from "@/models/Message";
import { Project } from "@/models/Project";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  await requireAdmin();
  await connectDB();
  const [total, unread, projects, published] = await Promise.all([
    Message.countDocuments(),
    Message.countDocuments({ read: false }),
    Project.countDocuments(),
    Project.countDocuments({ published: true }),
  ]);
  return (
    <>
      <h1>Dashboard</h1>
      <div className="adm-cards">
        <Link href="/y-admin/messages" className="adm-card"><b>{unread}</b><span>Unread messages</span></Link>
        <Link href="/y-admin/messages" className="adm-card"><b>{total}</b><span>Total messages</span></Link>
        <Link href="/y-admin/projects" className="adm-card"><b>{projects}</b><span>Projects</span></Link>
        <Link href="/y-admin/projects" className="adm-card"><b>{published}</b><span>Published</span></Link>
      </div>
    </>
  );
}
