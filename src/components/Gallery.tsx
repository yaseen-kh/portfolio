"use client";
import { useEffect, useState } from "react";
import type { Img } from "@/lib/projects";

export default function Gallery({ images, title }: { images: Img[]; title: string }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);
  if (!images.length) return null;
  const cur = images[i];
  return (
    <div>
      <div className="viewer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="main" src={cur.src} alt={cur.alt || `${title} screenshot`} onClick={() => setOpen(true)} />
        <span className="zoom">Click to enlarge</span>
      </div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((im, n) => (
            <button
              key={im.src}
              type="button"
              className={"thumbbtn" + (n === i ? " on" : "")}
              onClick={() => setI(n)}
              aria-label={`Screenshot ${n + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.src} alt="" />
            </button>
          ))}
        </div>
      )}
      <div className={"lb" + (open ? " open" : "")} onClick={() => setOpen(false)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {open && <img src={cur.src} alt={cur.alt} />}
      </div>
    </div>
  );
}
