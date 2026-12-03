import sanitizeHtml from "sanitize-html";

const ALLOWED = {
  allowedTags: ["p", "br", "strong", "b", "em", "i", "u", "s", "h2", "h3", "h4", "ul", "ol", "li", "a", "blockquote", "code", "pre", "hr"],
  allowedAttributes: { a: ["href", "target", "rel"] },
  allowedSchemes: ["http", "https", "mailto"],
  allowProtocolRelative: false,
  transformTags: {
    a: (tagName: string, attribs: Record<string, string>) => ({
      tagName,
      attribs: {
        ...(attribs.href ? { href: attribs.href } : {}),
        ...(attribs.href?.startsWith("http") ? { target: "_blank" } : {}),
        rel: "noopener noreferrer",
      },
    }),
  },
};

/** Whitelist-sanitise editor HTML. Run on save and again on render. */
export function sanitizeDescription(html: string): string {
  return sanitizeHtml(html ?? "", ALLOWED).trim();
}

/** Plain-text paragraphs (kept as a fallback copy in the `description` field). */
export function htmlToParagraphs(html: string): string[] {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .split(/\n+/).map((s) => s.trim()).filter(Boolean);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Converts the old **bold** / [text](url) paragraphs into HTML for the editor. */
export function paragraphsToHtml(paras: string[]): string {
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;
  return paras
    .map((p) => {
      let out = "", last = 0, m: RegExpExecArray | null;
      re.lastIndex = 0;
      while ((m = re.exec(p))) {
        out += esc(p.slice(last, m.index));
        out += m[1] ? `<strong>${esc(m[1])}</strong>` : `<a href="${esc(m[3])}">${esc(m[2])}</a>`;
        last = re.lastIndex;
      }
      out += esc(p.slice(last));
      return `<p>${out}</p>`;
    })
    .join("");
}
