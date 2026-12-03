"use client";
import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "./actions";
import RichText from "./RichText";

export type ProjectDefaults = {
  title: string; slug: string; summary: string; tagline: string; badge: string; cardTag: string;
  cardTech: string; category: string; status: string; statusNote: string; clientNote: string;
  liveUrl: string; description: string; stack: string; imageSrc: string; imageAlt: string;
  images: string; artEmoji: string; artGradient: string;
  hasDetails: boolean; featured: boolean; published: boolean; order: number;
};

export default function ProjectForm({
  action, defaults, submitLabel,
}: {
  action: (prev: FormState, f: FormData) => Promise<FormState>;
  defaults: ProjectDefaults;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, {});
  const d = defaults;
  return (
    <form action={formAction} className="adm-form">
      <label>Title *<input name="title" defaultValue={d.title} required maxLength={200} /></label>
      <label>Slug (URL part, auto from title if empty)<input name="slug" defaultValue={d.slug} maxLength={120} /></label>
      <label>Summary * (shown on the card)<textarea name="summary" defaultValue={d.summary} required rows={3} maxLength={1000} /></label>
      <label>Tagline<input name="tagline" defaultValue={d.tagline} maxLength={300} /></label>

      <div className="adm-row">
        <label>Category<input name="category" defaultValue={d.category} maxLength={80} /></label>
        <label>Status
          <select name="status" defaultValue={d.status}>
            <option value="completed">completed</option>
            <option value="live">live</option>
            <option value="in-development">in-development</option>
          </select>
        </label>
        <label>Order (lower shows first)<input name="order" type="number" defaultValue={d.order} /></label>
      </div>

      <div className="adm-row">
        <label>Badge<input name="badge" defaultValue={d.badge} maxLength={60} /></label>
        <label>Card tag<input name="cardTag" defaultValue={d.cardTag} maxLength={60} /></label>
        <label>Card tech (comma separated)<input name="cardTech" defaultValue={d.cardTech} maxLength={500} /></label>
      </div>

      <div className="adm-row">
        <label>Live URL<input name="liveUrl" defaultValue={d.liveUrl} placeholder="https://" maxLength={300} /></label>
        <label>Status note<input name="statusNote" defaultValue={d.statusNote} maxLength={300} /></label>
        <label>Client note<input name="clientNote" defaultValue={d.clientNote} maxLength={300} /></label>
      </div>

      <div className="adm-field">
        <span>Description</span>
        <RichText name="description" defaultValue={d.description} />
      </div>
      <label>
        Tech stack (one per line, like <code>Backend: Laravel, MySQL</code>)
        <textarea name="stack" defaultValue={d.stack} rows={5} maxLength={5000} />
      </label>

      <div className="adm-row">
        <label>Thumbnail path<input name="imageSrc" defaultValue={d.imageSrc} placeholder="/img/projects/x.jpg" maxLength={300} /></label>
        <label>Thumbnail alt text<input name="imageAlt" defaultValue={d.imageAlt} maxLength={200} /></label>
      </div>
      <label>
        Gallery images (one per line, like <code>/img/projects/a.jpg | alt text</code>)
        <textarea name="images" defaultValue={d.images} rows={5} maxLength={10000} />
      </label>

      <div className="adm-row">
        <label>Card emoji (used when no thumbnail)<input name="artEmoji" defaultValue={d.artEmoji} maxLength={10} /></label>
        <label>Card gradient (CSS)<input name="artGradient" defaultValue={d.artGradient} maxLength={200} /></label>
      </div>

      <div className="adm-checks">
        <label><input type="checkbox" name="published" defaultChecked={d.published} /> Published</label>
        <label><input type="checkbox" name="featured" defaultChecked={d.featured} /> Featured</label>
        <label><input type="checkbox" name="hasDetails" defaultChecked={d.hasDetails} /> Has detail page</label>
      </div>

      {state.error && <p className="adm-err">{state.error}</p>}
      <div className="adm-actions">
        <button disabled={pending}>{pending ? "Saving..." : submitLabel}</button>
        <Link href="/y-admin/projects" className="adm-btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}
