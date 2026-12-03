import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { logout } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const s = await requireAdmin();
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <div className="adm-brand">Yaseen<b>.</b>Admin</div>
        <Link href="/y-admin/dashboard">Dashboard</Link>
        <Link href="/y-admin/messages">Messages</Link>
        <Link href="/y-admin/projects">Projects</Link>
        <div className="adm-sp" />
        <Link href="/" target="_blank">View site</Link>
        <form action={logout}>
          <button className="adm-link">Log out ({s.username})</button>
        </form>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
