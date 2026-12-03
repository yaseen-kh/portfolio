"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import { sanitizeDescription, htmlToParagraphs } from "@/lib/richtext";

export type FormState = { error?: string };

const RESERVED = new Set(["new"]);
const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
const bool = (f: FormData, k: string) => f.get(k) === "on";
const okSrc = (s: string) => /^(\/|https:\/\/)/.test(s);

function parse(f: FormData): { data?: Record<string, unknown> & { slug: string }; error?: string } {
  const title = str(f, "title", 200);
  const slug = (str(f, "slug", 120) || title)
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const summary = str(f, "summary", 1000);
  if (!title) return { error: "Title is required." };
  if (!slug || RESERVED.has(slug)) return { error: "Please use a different slug." };
  if (!summary) return { error: "Summary is required." };

  const liveUrl = str(f, "liveUrl", 300);
  if (liveUrl && !/^https?:\/\//i.test(liveUrl)) return { error: "Live URL must start with http:// or https://" };

  const status = str(f, "status", 30);
  if (!["live", "in-development", "completed"].includes(status)) return { error: "Invalid status." };

  const order = Number(str(f, "order", 10));
  if (!Number.isFinite(order)) return { error: "Order must be a number." };

  const descriptionHtml = sanitizeDescription(str(f, "description", 60000));
  const description = htmlToParagraphs(descriptionHtml);

  const stack = str(f, "stack", 5000).split(/\r?\n/).map((line) => {
    const i = line.indexOf(":");
    if (i < 1) return null;
    const items = line.slice(i + 1).split(",").map((s) => s.trim()).filter(Boolean);
    return { label: line.slice(0, i).trim(), items };
  }).filter((x): x is { label: string; items: string[] } => !!x && x.items.length > 0);

  const images: { src: string; alt: string }[] = [];
  for (const line of str(f, "images", 10000).split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [src, ...alt] = line.split("|");
    if (!okSrc(src.trim())) return { error: `Image path must start with / or https:// (${src.trim().slice(0, 40)})` };
    images.push({ src: src.trim(), alt: alt.join("|").trim() });
  }

  const imgSrc = str(f, "imageSrc", 300);
  if (imgSrc && !okSrc(imgSrc)) return { error: "Thumbnail path must start with / or https://" };
  const emoji = str(f, "artEmoji", 10);
  const gradient = str(f, "artGradient", 200);

  return {
    data: {
      title, slug, summary,
      tagline: str(f, "tagline", 300),
      badge: str(f, "badge", 60),
      cardTag: str(f, "cardTag", 60),
      cardTech: str(f, "cardTech", 500).split(",").map((s) => s.trim()).filter(Boolean),
      category: str(f, "category", 80),
      status,
      statusNote: str(f, "statusNote", 300),
      clientNote: str(f, "clientNote", 300),
      liveUrl: liveUrl || null,
      description, descriptionHtml, stack, images,
      image: imgSrc ? { src: imgSrc, alt: str(f, "imageAlt", 200) } : null,
      art: emoji || gradient ? { emoji, gradient } : null,
      hasDetails: bool(f, "hasDetails"),
      featured: bool(f, "featured"),
      published: bool(f, "published"),
      order,
    },
  };
}

function refresh(slug: string) {
  revalidatePath("/");
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/y-admin/projects");
  revalidatePath("/y-admin/dashboard");
}

export async function createProject(_p: FormState, f: FormData): Promise<FormState> {
  await requireAdmin();
  const { data, error } = parse(f);
  if (!data) return { error };
  try {
    await connectDB();
    if (await Project.exists({ slug: data.slug })) return { error: "A project with this slug already exists." };
    await Project.create(data);
  } catch (e) {
    console.error("[project create]", (e as Error).message);
    return { error: "Could not save the project." };
  }
  refresh(data.slug);
  redirect(`/y-admin/projects/${data.slug}`);
}

export async function updateProject(oldSlug: string, _p: FormState, f: FormData): Promise<FormState> {
  await requireAdmin();
  const { data, error } = parse(f);
  if (!data) return { error };
  try {
    await connectDB();
    if (data.slug !== oldSlug && (await Project.exists({ slug: data.slug })))
      return { error: "Another project already uses this slug." };
    const r = await Project.updateOne({ slug: oldSlug }, { $set: data });
    if (!r.matchedCount) return { error: "Project not found." };
  } catch (e) {
    console.error("[project update]", (e as Error).message);
    return { error: "Could not save the project." };
  }
  refresh(oldSlug);
  refresh(data.slug);
  redirect(`/y-admin/projects/${data.slug}`);
}

export async function deleteProject(slug: string) {
  await requireAdmin();
  await connectDB();
  await Project.deleteOne({ slug });
  refresh(slug);
  redirect("/y-admin/projects");
}

export async function togglePublished(slug: string) {
  await requireAdmin();
  await connectDB();
  const p = await Project.findOne({ slug }).select("published");
  if (p) {
    p.published = !p.published;
    await p.save();
  }
  refresh(slug);
}
