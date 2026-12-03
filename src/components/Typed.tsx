"use client";
import { useEffect, useState } from "react";

export default function Typed({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0,
      c = 0,
      del = false,
      timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let delay = del ? 35 : 75;
      if (!del && c === word.length) {
        del = true;
        delay = 1600;
      } else if (del && c === 0) {
        del = false;
        w = (w + 1) % words.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };
    setText("");
    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, [words]);
  return (
    <>
      <span id="typed">{text}</span>
      <span className="caret"></span>
    </>
  );
}
