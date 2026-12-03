import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import ProjectForm, { type ProjectDefaults } from "../../ProjectForm";
import { updateProject } from "../../actions";
import { paragraphsToHtml } from "@/lib/richtext";

export const dynamic = "force-dynamic";

export default async function EditProject({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  await connectDB();
  const p = await Project.findOne({ slug: String(slug).toLowerCase() }).lean();
  if (!p) notFound();

  const defaults: ProjectDefaults = {
    title: p.title, slug: p.slug, summary: p.summary, tagline: p.tagline ?? "", badge: p.badge ?? "",
    cardTag: p.cardTag ?? "", cardTech: (p.cardTech ?? []).join(", "), category: p.category ?? "",
    status: p.status ?? "completed", statusNote: p.statusNote ?? "", clientNote: p.clientNote ?? "",
    liveUrl: p.liveUrl ?? "", description: p.descriptionHtml || paragraphsToHtml(p.description ?? []),
    stack: (p.stack ?? []).map((s) => `${s.label}: ${(s.items ?? []).join(", ")}`).join("\n"),
    imageSrc: p.image?.src ?? "", imageAlt: p.image?.alt ?? "",
    images: (p.images ?? []).map((i) => `${i.src} | ${i.alt ?? ""}`).join("\n"),
    artEmoji: p.art?.emoji ?? "", artGradient: p.art?.gradient ?? "",
    hasDetails: !!p.hasDetails, featured: !!p.featured, published: !!p.published, order: p.order ?? 100,
  };

  return (
    <>
      <p><Link href={`/y-admin/projects/${p.slug}`}>&larr; Back to project</Link></p>
      <h1>Edit: {p.title}</h1>
      <ProjectForm action={updateProject.bind(null, p.slug)} defaults={defaults} submitLabel="Save changes" />
    </>
  );
}
