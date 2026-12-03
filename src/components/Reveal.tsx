"use client";
import { useEffect } from "react";

/** Scroll-reveal with stagger. Pass [selector, direction] groups. */
export default function Reveal({ groups }: { groups: [string, string][] }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("in");
          const d = parseFloat(el.style.getPropertyValue("--d")) || 0;
          setTimeout(() => {
            el.classList.remove("reveal", "in", "left", "right");
            el.style.removeProperty("--d");
          }, 1100 + d * 1000);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    groups.forEach(([sel, dir]) =>
      document.querySelectorAll<HTMLElement>(sel).forEach((el, i) => {
        el.classList.add("reveal");
        if (dir) el.classList.add(dir);
        el.style.setProperty("--d", (i % 3) * 0.12 + "s");
        io.observe(el);
      })
    );
    return () => io.disconnect();
  }, [groups]);
  return null;
}
