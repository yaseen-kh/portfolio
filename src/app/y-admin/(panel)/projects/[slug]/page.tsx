import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import DeleteButton from "../DeleteButton";
import { deleteProject, togglePublished } from "../actions";

export const dynamic = "force-dynamic";

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  await connectDB();
  const p = await Project.findOne({ slug: String(slug).toLowerCase() }).lean();
  if (!p) notFound();
  return (
    <>
      <p><Link href="/y-admin/projects">&larr; All projects</Link></p>
      <h1>{p.title}</h1>
      <div className="adm-actions" style={{ marginBottom: 18 }}>
        <Link href={`/y-admin/projects/${p.slug}/edit`} className="adm-btn">Edit</Link>
        <form action={togglePublished.bind(null, p.slug)}>
          <button className="adm-btn-ghost">{p.published ? "Unpublish" : "Publish"}</button>
        </form>
        <DeleteButton action={deleteProject.bind(null, p.slug)} title={p.title} />
      </div>
      <dl className="adm-dl">
        <dt>Slug</dt><dd>{p.slug}</dd>
        <dt>Category</dt><dd>{p.category || "-"}</dd>
        <dt>Status</dt><dd>{p.status}{p.statusNote ? `: ${p.statusNote}` : ""}</dd>
        <dt>Published</dt><dd>{p.published ? "Yes" : "No"}</dd>
        <dt>Featured</dt><dd>{p.featured ? "Yes" : "No"}</dd>
        <dt>Order</dt><dd>{p.order}</dd>
        <dt>Live URL</dt><dd>{p.liveUrl ? <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">{p.liveUrl}</a> : "-"}</dd>
        <dt>Client note</dt><dd>{p.clientNote || "-"}</dd>
        <dt>Card tag / tech</dt><dd>{p.cardTag || "-"} / {(p.cardTech ?? []).join(", ") || "-"}</dd>
      </dl>
      <h3>Summary</h3>
      <div className="adm-box">{p.summary}</div>
      <h3>Description</h3>
      <div className="adm-box">{(p.description ?? []).map((d, i) => <p key={i}>{d}</p>)}</div>
      <h3>Tech stack</h3>
      <div className="adm-box">
        {(p.stack ?? []).map((s) => <p key={s.label}><b>{s.label}:</b> {(s.items ?? []).join(", ")}</p>)}
      </div>
      <h3>Images ({(p.images ?? []).length})</h3>
      <div className="adm-box">{(p.images ?? []).map((i) => <div key={i.src} className="adm-muted">{i.src}</div>)}</div>
      <p style={{ marginTop: 16 }}><Link href={`/projects/${p.slug}`} target="_blank">View on site &rarr;</Link></p>
    </>
  );
}
