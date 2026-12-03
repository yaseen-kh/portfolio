import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";

export const dynamic = "force-dynamic";

export default async function Projects() {
  await requireAdmin();
  await connectDB();
  const list = await Project.find().sort({ order: 1 }).select("title slug category status published featured order").lean();
  return (
    <>
      <div className="adm-head">
        <h1>Projects <small>({list.length})</small></h1>
        <Link href="/y-admin/projects/new" className="adm-btn">+ New project</Link>
      </div>
      <table className="adm-table">
        <thead><tr><th>#</th><th>Title</th><th>Category</th><th>Status</th><th>Visible</th></tr></thead>
        <tbody>
          {list.map((p) => (
            <tr key={p.slug}>
              <td className="adm-muted">{p.order}</td>
              <td><Link href={`/y-admin/projects/${p.slug}`}>{p.title}</Link>{p.featured && <span className="adm-tag">featured</span>}</td>
              <td>{p.category}</td>
              <td>{p.status}</td>
              <td>{p.published ? "Published" : <span className="adm-muted">Hidden</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
