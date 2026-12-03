import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import ProjectForm, { type ProjectDefaults } from "../ProjectForm";
import { createProject } from "../actions";

const empty: ProjectDefaults = {
  title: "", slug: "", summary: "", tagline: "", badge: "", cardTag: "", cardTech: "", category: "",
  status: "completed", statusNote: "", clientNote: "", liveUrl: "", description: "", stack: "",
  imageSrc: "", imageAlt: "", images: "", artEmoji: "", artGradient: "",
  hasDetails: true, featured: false, published: true, order: 100,
};

export default async function NewProject() {
  await requireAdmin();
  return (
    <>
      <p><Link href="/y-admin/projects">&larr; All projects</Link></p>
      <h1>New project</h1>
      <ProjectForm action={createProject} defaults={empty} submitLabel="Create project" />
    </>
  );
}
