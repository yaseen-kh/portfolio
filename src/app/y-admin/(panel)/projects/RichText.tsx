"use client";
import { useState } from "react";
import { useEditor, EditorContent, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

/** Tiptap editor. Writes its HTML into a hidden input so it posts with the normal form. */
export default function RichText({ name, defaultValue }: { name: string; defaultValue: string }) {
  const [html, setHtml] = useState(defaultValue);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, HTMLAttributes: { rel: "noopener noreferrer" } },
      }),
    ],
    content: defaultValue,
    editorProps: { attributes: { class: "adm-rt-body" } },
    onUpdate: ({ editor }) => setHtml(editor.isEmpty ? "" : editor.getHTML()),
  });

  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: !!editor?.isActive("bold"),
      italic: !!editor?.isActive("italic"),
      strike: !!editor?.isActive("strike"),
      h2: !!editor?.isActive("heading", { level: 2 }),
      h3: !!editor?.isActive("heading", { level: 3 }),
      ul: !!editor?.isActive("bulletList"),
      ol: !!editor?.isActive("orderedList"),
      quote: !!editor?.isActive("blockquote"),
      link: !!editor?.isActive("link"),
    }),
  });
  const s = state ?? { bold: false, italic: false, strike: false, h2: false, h3: false, ul: false, ol: false, quote: false, link: false };

  if (!editor) return <div className="adm-rt"><div className="adm-rt-body" /></div>;
  const c = () => editor.chain().focus();

  function setLink() {
    const prev = editor!.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL (https://... or /path). Leave empty to remove.", prev ?? "https://");
    if (url === null) return;
    if (url === "") return void c().extendMarkRange("link").unsetLink().run();
    if (!/^(https?:\/\/|\/|mailto:)/.test(url)) return;
    c().extendMarkRange("link").setLink({ href: url }).run();
  }

  const B = ({ on, run, label, title }: { on?: boolean; run: () => void; label: React.ReactNode; title: string }) => (
    <button type="button" className={on ? "on" : ""} onClick={run} title={title}>{label}</button>
  );

  return (
    <div className="adm-rt">
      <div className="adm-rt-bar">
        <B on={s.bold} run={() => c().toggleBold().run()} label={<b>B</b>} title="Bold (Ctrl+B)" />
        <B on={s.italic} run={() => c().toggleItalic().run()} label={<i>I</i>} title="Italic (Ctrl+I)" />
        <B on={s.strike} run={() => c().toggleStrike().run()} label={<s>S</s>} title="Strikethrough" />
        <span className="sep" />
        <B on={s.h2} run={() => c().toggleHeading({ level: 2 }).run()} label="H2" title="Heading" />
        <B on={s.h3} run={() => c().toggleHeading({ level: 3 }).run()} label="H3" title="Sub-heading" />
        <span className="sep" />
        <B on={s.ul} run={() => c().toggleBulletList().run()} label="• List" title="Bullet list" />
        <B on={s.ol} run={() => c().toggleOrderedList().run()} label="1. List" title="Numbered list" />
        <B on={s.quote} run={() => c().toggleBlockquote().run()} label="Quote" title="Quote" />
        <span className="sep" />
        <B on={s.link} run={setLink} label="Link" title="Link" />
        <B run={() => c().undo().run()} label="Undo" title="Undo" />
        <B run={() => c().redo().run()} label="Redo" title="Redo" />
      </div>
      <EditorContent editor={editor} />
      <input type="hidden" name={name} value={html} />
    </div>
  );
}
