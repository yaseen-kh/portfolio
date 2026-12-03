import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import { Inline } from "@/lib/markup";
import { sanitizeDescription } from "@/lib/richtext";
import { getProject, getProjects } from "@/lib/projects";

export const revalidate = 60;

const GROUPS: [string, string][] = [
  [".viewer, .thumbs, .info", ""],
  [".about-proj .eyebrow, .about-proj h2, .about-proj .text", ""],
  [".nav-card", ""],
  [".cta .wrap > *", ""],
];

export async function generateStaticParams() {
  return (await getProjects()).filter((p) => p.hasDetails).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = await getProject(slug);
  if (!r) return { title: "Project not found" };
  return { title: `${r.project.title} | Yaseen Ahmad`, description: r.project.tagline || r.project.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = await getProject(slug);
  if (!r || !r.project.hasDetails) notFound();
  const { project: p, prev, next } = r;
  const images = p.images.length ? p.images : p.image ? [p.image] : [];
  const live = p.liveUrl;

  return (
    <div className="dp">
      <SiteHeader />
      <Reveal groups={GROUPS} />
      <main>
        <section className="phero">
          <div className="blob b1"></div>
          <div className="blob b2"></div>
          <div className="wrap">
            <div className="crumbs">
              <Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/#projects">Projects</Link> &nbsp;/&nbsp; {p.title}
            </div>
            <span className="pill" style={{ background: p.art?.gradient || "var(--grad)" }}>
              {p.badge || p.cardTag}
            </span>
            <h1>{p.title}</h1>
            <p>{p.tagline || p.summary}</p>
          </div>
        </section>

        <section className="detail">
          <div className="wrap detail-grid">
            <Gallery images={images} title={p.title} />
            <aside className="side">
              <div className="info">
                {p.category && (
                  <div className="row">
                    <small>Category</small>
                    <div>{p.category}</div>
                  </div>
                )}
                {p.statusNote && (
                  <div className="row">
                    <small>Status</small>
                    <div>{p.statusNote}</div>
                  </div>
                )}
                {live && (
                  <div className="row">
                    <small>Live site</small>
                    <div>
                      <a href={live} target="_blank" rel="noopener noreferrer">
                        {live.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
                      </a>
                    </div>
                  </div>
                )}
                {p.clientNote && (
                  <div className="row">
                    <small>Project URL</small>
                    <div>{p.clientNote}</div>
                  </div>
                )}
                {p.stack.map((s) => (
                  <div className="row" key={s.label}>
                    <small>{s.label}</small>
                    {s.items.length > 1 ? (
                      <div className="tags">
                        {s.items.map((i) => (
                          <span key={i}>{i}</span>
                        ))}
                      </div>
                    ) : (
                      <div>{s.items[0]}</div>
                    )}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="about-proj">
          <div className="wrap">
            <div className="eyebrow">Overview</div>
            <h2>About this project</h2>
            {p.descriptionHtml ? (
              <div className="text" dangerouslySetInnerHTML={{ __html: sanitizeDescription(p.descriptionHtml) }} />
            ) : (
              <div className="text">
                {p.description.map((d, i) => (
                  <p key={i}>
                    <Inline text={d} />
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="pn">
          <div className="wrap">
            <Link className="nav-card" href={`/projects/${prev.slug}`}>
              <small>← Previous project</small>
              <b>{prev.title}</b>
            </Link>
            <Link className="btn primary all" href="/#projects">
              All projects
            </Link>
            <Link className="nav-card next" href={`/projects/${next.slug}`}>
              <small>Next project →</small>
              <b>{next.title}</b>
            </Link>
          </div>
        </section>

        <section className="cta">
          <div className="wrap">
            <h2>Like what you see?</h2>
            <p>Let&apos;s build something great together.</p>
            <Link className="btn primary" href="/#contact">
              Get in Touch
            </Link>
          </div>
        </section>
      </main>
      <footer>&copy; {new Date().getFullYear()} Yaseen Ahmad. All rights reserved.</footer>
    </div>
  );
}
