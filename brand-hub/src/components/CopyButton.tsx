"use client";
import { useState } from "react";

export function CopyButton({ text, label = "Copy", className = "btn btn-primary" }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className={className}
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); } catch {
          const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
        }
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
    >
      <span aria-live="polite">{done ? "Copied ✓" : label}</span>
    </button>
  );
}
