"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

const LINKS = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Contact", "contact"],
];

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const hdr = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const links = nav.current ? [...nav.current.querySelectorAll("a")] : [];
    const secs = home ? links.map((a) => document.getElementById(a.getAttribute("data-id")!)) : [];
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      hdr.current?.classList.toggle("solid", y > 40);
      if (bar.current) bar.current.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      if (!home) return;
      let cur = -1;
      secs.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = i;
      });
      links.forEach((a, i) => a.classList.toggle("active", i === cur));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  return (
    <>
      <div id="bar" ref={bar} />
      <header id="hdr" ref={hdr} className={home ? "" : "solid"}>
        <div className="wrap">
          <Link href="/" className="brand">
            Yaseen<b>.</b>Ahmad
          </Link>
          <nav ref={nav}>
            {LINKS.map(([label, id]) => (
              <a
                key={id}
                data-id={id}
                href={home ? `#${id}` : `/#${id}`}
                className={!home && id === "projects" ? "active" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
