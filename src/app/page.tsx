import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Reveal from "@/components/Reveal";
import Typed from "@/components/Typed";
import CountUp from "@/components/CountUp";
import ContactForm from "@/components/ContactForm";
import { Inline } from "@/lib/markup";
import { getProjects, type ProjectView } from "@/lib/projects";

export const revalidate = 60;

const WORDS = ["PHP Laravel Developer", "Backend & API Developer", "CodeIgniter Developer", "Full-Stack Web Developer"];
const GROUPS: [string, string][] = [
  [".eyebrow, section h2, .sub", ""],
  [".about-grid > div", "left"],
  [".facts", "right"],
  [".skill-card", ""],
  [".job", "left"],
  [".card", ""],
  [".ex", ""],
  [".edu-card", ""],
  [".c-item", ""],
  [".cform", ""],
];

function liveHost(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function Card({ p }: { p: ProjectView }) {
  return (
    <article className={"card" + (p.featured ? " featured" : "")}>
      {p.image ? (
        <div className="thumb">
          <span className="tagline">{p.cardTag}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image.src} alt={p.image.alt} loading="lazy" />
        </div>
      ) : (
        <div className="thumb art" style={{ background: p.art?.gradient }}>
          <span className="tagline">{p.cardTag}</span>
          {p.art?.emoji}
        </div>
      )}
      <div className="body">
        {p.featured && p.liveUrl && (
          <div className="live">
            <i></i> Live &middot; {liveHost(p.liveUrl)}
          </div>
        )}
        <h3>{p.title}</h3>
        <p>
          <Inline text={p.summary} />
        </p>
        <div className="tags">
          {p.cardTech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {p.featured ? (
          <div className="links">
            {p.liveUrl && (
              <a className="btn primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit Live Site ↗
              </a>
            )}
            {p.hasDetails && (
              <Link className="btn ghost" href={`/projects/${p.slug}`}>
                View details
              </Link>
            )}
          </div>
        ) : (
          p.hasDetails && (
            <Link className="more" href={`/projects/${p.slug}`}>
              View details →
            </Link>
          )
        )}
      </div>
    </article>
  );
}

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <SiteHeader home />
      <Reveal groups={GROUPS} />
      <main id="top">
        <section className="hero">
          <div className="blob b1"></div>
          <div className="blob b2"></div>
          <div className="wrap">
            <div>
              <span className="badge">
                <i></i> Available for new opportunities
              </span>
              <h1>
                Hi, I&apos;m <span>Yaseen Ahmad</span>
              </h1>
              <div className="role">
                <Typed words={WORDS} />
              </div>
              <p className="lead">
                I build clean, secure and scalable web applications, from e-commerce and SaaS platforms to REST
                APIs, payment gateways and admin panels.
              </p>
              <div className="btns">
                <a className="btn primary" href="#projects">
                  View My Work
                </a>
                <a className="btn ghost" href="#contact">
                  Get in Touch
                </a>
              </div>
              <div className="hero-stats">
                <div>
                  <CountUp to={4} suffix="+" />
                  <span>Years Experience</span>
                </div>
                <div>
                  <CountUp to={15} suffix="+" />
                  <span>Laravel Projects</span>
                </div>
                <div>
                  <CountUp to={2} />
                  <span>Companies</span>
                </div>
              </div>
            </div>
            <div className="photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/yaseen-professional.jpg" alt="Yaseen Ahmad, PHP Laravel Developer" />
              <div className="chip">
                <b>Laravel</b>CodeIgniter &middot; Node.js
              </div>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <div className="eyebrow">About Me</div>
            <h2>Focused on clean, secure code</h2>
            <div className="about-grid">
              <div>
                <p style={{ marginTop: 22 }}>
                  PHP Laravel Developer with 4+ years of professional experience building and maintaining web
                  applications with PHP, Laravel, CodeIgniter and MySQL.
                </p>
                <p>
                  I have delivered 15+ Laravel projects across e-commerce, SaaS, LMS, fintech and game backends,
                  including REST APIs, payment gateways, admin panels and third-party integrations. My focus is always
                  on clean, secure and maintainable code.
                </p>
              </div>
              <ul className="facts">
                <li>
                  <span>Location</span>Islamabad, Pakistan
                </li>
                <li>
                  <span>Email</span>
                  <a href="mailto:yaseenahm324@gmail.com">yaseenahm324@gmail.com</a>
                </li>
                <li>
                  <span>Phone</span>
                  <a href="tel:+923245753308">+92 324 5753308</a>
                </li>
                <li>
                  <span>Languages</span>
                  <div className="langs">
                    <em>English</em>
                    <em>Urdu</em>
                    <em>Pashto</em>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="alt">
          <div className="wrap">
            <div className="eyebrow">Skills</div>
            <h2>Tech I work with</h2>
            <p className="sub">A full-stack toolkit centred on the PHP ecosystem, with modern JavaScript on the side.</p>
            <div className="skills">
              {[
                ["Backend", ["Core PHP", "Laravel", "CodeIgniter", "Laravel API", "Node.js / Express"]],
                ["Database", ["MySQL", "MongoDB"]],
                ["Frontend", ["HTML", "CSS", "Bootstrap", "jQuery", "JavaScript", "Next.js"]],
                ["Tools & Version Control", ["Git", "GitLab", "GitHub", "Postman"]],
              ].map(([title, tags]) => (
                <div className="skill-card" key={title as string}>
                  <h3>{title as string}</h3>
                  <div className="tags">
                    {(tags as string[]).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <div className="eyebrow">Experience</div>
            <h2>Professional journey</h2>
            <p className="sub">Hands-on experience building and shipping real products.</p>
            <div className="timeline">
              <div className="job">
                <div className="job-head">
                  <div>
                    <h3>PHP Developer</h3>
                    <div className="co">Vizz Web Solutions Pvt. Ltd</div>
                  </div>
                  <div className="when">
                    <b>04/2022 to Present</b>
                    <br />
                    Bahria Town, Rawalpindi
                  </div>
                </div>
                <ul>
                  <li>Developed and maintained web applications using PHP, Laravel, CodeIgniter 3 and MySQL.</li>
                  <li>Built new modules and backend features, and improved existing PHP applications.</li>
                  <li>Wrote RESTful APIs, AJAX functionality and third-party integrations (Stripe, Twilio, Zoom).</li>
                  <li>Optimized database queries and server-side logic for better performance.</li>
                  <li>Debugged and fixed production issues, refactored legacy code and followed Laravel best practices.</li>
                </ul>
              </div>
              <div className="job">
                <div className="job-head">
                  <div>
                    <h3>PHP Laravel Developer</h3>
                    <div className="co">
                      <a href="https://bbtech.ae/" target="_blank" rel="noopener noreferrer">
                        BBtech UAE
                      </a>
                    </div>
                  </div>
                  <div className="when">
                    <b>Part-time &middot; 1 year</b>
                  </div>
                </div>
                <ul>
                  <li>
                    Worked on <b>Protoj</b>, a Laravel-based SaaS product with real-time features and scalable
                    architecture.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="alt">
          <div className="wrap">
            <div className="eyebrow">Projects</div>
            <h2>Selected work</h2>
            <p className="sub">
              A mix of Laravel, CodeIgniter, Core PHP and Next.js/Node.js projects delivered for clients in Pakistan, the
              UK, Canada and the UAE.
            </p>
            <div className="grid">
              {projects.map((p) => (
                <Card key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>

        <section className="extra">
          <div className="wrap">
            <div className="eyebrow">Beyond PHP</div>
            <h2>Additional expertise</h2>
            <p className="sub">
              Since July 2025 I have also worked with the modern JavaScript stack (Node.js, Express.js, Next.js and
              MongoDB), building RESTful APIs, social media (Facebook, Instagram, YouTube) and payment gateway
              integrations, and AI-powered platforms for live client projects.
            </p>
            <div className="ex-grid">
              <div className="ex">
                <div className="ico">⚙️</div>
                <h3>Node.js Projects</h3>
                <p>Worked on a Node.js project in collaboration with a frontend developer.</p>
              </div>
              <div className="ex">
                <div className="ico">🛒</div>
                <h3>Shopify</h3>
                <p>
                  Built a Shopify store independently from Figma design to live site:{" "}
                  <a href="https://fungibulldrinks.com" target="_blank" rel="noopener noreferrer">
                    fungibulldrinks.com
                  </a>
                </p>
              </div>
              <div className="ex">
                <div className="ico">🌐</div>
                <h3>WordPress &amp; Odoo</h3>
                <p>WordPress development, including a recent website for a dermatologist, plus Odoo customization.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="education">
          <div className="wrap">
            <div className="eyebrow">Education</div>
            <h2>Academic background</h2>
            <div className="edu" style={{ marginTop: 36 }}>
              <div className="edu-card">
                <div className="yr">2018 to 2020</div>
                <h3>Bachelor of Computer Science (B.Sc)</h3>
                <p>Islamabad Model College for Boys F 10/4, affiliated with Quaid-e-Azam University Islamabad.</p>
              </div>
              <div className="edu-card">
                <div className="yr">2015 to 2017</div>
                <h3>Higher Secondary School Certificate (F.Sc)</h3>
                <p>Federal Board (FBISE)</p>
              </div>
              <div className="edu-card">
                <div className="yr">2013 to 2014</div>
                <h3>Secondary School Certificate (Metric Science)</h3>
                <p>Mardan Board KPK (BISEM)</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <div className="eyebrow" style={{ color: "var(--cyan)" }}>
              Contact
            </div>
            <h2>Let&apos;s work together</h2>
            <p className="sub">Have a project in mind or a role to fill? I&apos;d love to hear from you.</p>
            <div className="c-grid">
              <a className="c-item" href="mailto:yaseenahm324@gmail.com">
                <div className="ico">✉️</div>
                <small>Email</small>
                <span>yaseenahm324@gmail.com</span>
              </a>
              <a className="c-item" href="tel:+923245753308">
                <div className="ico">📞</div>
                <small>Phone</small>
                <span>+92 324 5753308</span>
              </a>
              <a
                className="c-item"
                href="https://www.linkedin.com/in/yaseen-ahmad-798874269/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="ico">💼</div>
                <small>LinkedIn</small>
                <span>yaseen-ahmad</span>
              </a>
              <div className="c-item">
                <div className="ico">📍</div>
                <small>Location</small>
                <span>Islamabad, Pakistan</span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer>&copy; {new Date().getFullYear()} Yaseen Ahmad. All rights reserved.</footer>
    </>
  );
}
