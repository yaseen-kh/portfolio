"use client";

export default function DeleteButton({ action, title }: { action: () => Promise<void>; title: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}" permanently? This cannot be undone.`)) e.preventDefault();
      }}
    >
      <button className="adm-danger">Delete</button>
    </form>
  );
}
