import seed from "@/data/projects.seed.json";
import { connectDB, hasDb } from "./mongodb";
import { Project } from "@/models/Project";

export type Img = { src: string; alt: string };
export type ProjectView = {
  title: string; slug: string; summary: string; tagline: string; badge: string;
  cardTag: string; cardTech: string[]; category: string;
  status: "live" | "in-development" | "completed"; statusNote: string; clientNote: string;
  liveUrl: string | null; description: string[]; descriptionHtml?: string;
  stack: { label: string; items: string[] }[];
  image: Img | null; images: Img[]; art: { emoji: string; gradient: string } | null;
  hasDetails: boolean; featured: boolean; published: boolean; order: number;
};

const fromSeed = (): ProjectView[] =>
  (seed as unknown as ProjectView[]).filter((p) => p.published).sort((a, b) => a.order - b.order);

/** Published projects, ordered. MongoDB first; falls back to bundled seed if DB is unavailable/empty. */
export async function getProjects(): Promise<ProjectView[]> {
  if (hasDb()) {
    try {
      await connectDB();
      const docs = await Project.find({ published: true }).sort({ order: 1 }).lean();
      if (docs.length) return JSON.parse(JSON.stringify(docs)) as ProjectView[];
    } catch (e) {
      console.error("[projects] Mongo unavailable, using seed:", (e as Error).message);
    }
  }
  return fromSeed();
}

export async function getProject(slug: string) {
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  return { project: all[i], prev: all[(i - 1 + all.length) % all.length], next: all[(i + 1) % all.length] };
}
