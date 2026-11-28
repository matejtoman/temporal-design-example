"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { NAV } from "@/lib/nav";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Sidebar() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const norm = (p: string) => (p.endsWith("/") ? p : p + "/");
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-top">
        <Link href="/" className="brand" aria-label="Temporal Brand Hub home">
          <Logo height={22} />
          <span className="ts-eyebrow-s brand-sub">Brand Hub</span>
        </Link>
        <button className="menu-btn ts-eyebrow-s" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="nav" aria-label="Brand Hub sections">
        {NAV.map((g) => (
          <div key={g.group} className="nav-group">
            <div className="ts-eyebrow-s nav-label">{g.group}</div>
            <ul>
              {g.items.map((it) => {
                const active = it.href === "/" ? path === "/" : norm(path).startsWith(it.href);
                return (
                  <li key={it.href}>
                    <Link href={it.href} aria-current={active ? "page" : undefined} className={active ? "active" : ""}>
                      {it.label}
                      {it.badge && <span className={`chip ${it.badge === "New" ? "chip-defined" : it.badge === "Draft" ? "chip-draft" : "chip-missing"}`}>{it.badge}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="sidebar-foot">
          <ThemeToggle />
          <p className="ts-caption muted">
            Cosmic Pop · v0.1 draft. Tokens synced from Figma.
          </p>
        </div>
      </nav>
    </aside>
  );
}
