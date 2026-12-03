"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<{ kind: "idle" | "sending" | "ok" | "err"; text?: string }>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      form.reset();
      setState({ kind: "ok", text: "Thanks! Your message has been sent." });
    } catch (err) {
      setState({ kind: "err", text: (err as Error).message });
    }
  }

  return (
    <form className="cform" onSubmit={onSubmit}>
      <div className="two">
        <input name="name" placeholder="Your name" required maxLength={120} />
        <input name="email" type="email" placeholder="Your email" required maxLength={200} />
      </div>
      <input name="subject" placeholder="Subject (optional)" maxLength={200} />
      <textarea name="message" placeholder="Tell me about your project or role..." required maxLength={5000} />
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn primary" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending..." : "Send message"}
      </button>
      {state.text && <div className={"msg " + (state.kind === "ok" ? "ok" : "err")}>{state.text}</div>}
    </form>
  );
}
