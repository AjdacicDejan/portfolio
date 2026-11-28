"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Item = { label: string; hint: string; href: string; external?: boolean };

const items: Item[] = [
  { label: "Services", hint: "Section", href: "/#services" },
  { label: "Projects", hint: "Section", href: "/#projects" },
  { label: "Process", hint: "Section", href: "/#process" },
  { label: "Stack", hint: "Section", href: "/#stack" },
  { label: "About", hint: "Section", href: "/#about" },
  ...projects.map((p) => ({ label: p.name, hint: p.track === "web" ? "Full-stack project" : "AI / ML project", href: `/projects/${p.slug}/` })),
  { label: "Hire me on Upwork", hint: "Opens Upwork", href: site.upwork, external: true },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => (i.label + " " + i.hint).toLowerCase().includes(s)) : items;
  }, [q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => input.current?.focus(), 0);
    }
  }, [open]);

  const go = (i: Item | undefined) => {
    if (!i) return;
    setOpen(false);
    if (i.external) window.location.href = i.href;
    else router.push(i.href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 items-center gap-2 rounded-[10px] border border-line bg-surface px-3 text-sm text-muted"
        aria-label="Search the site"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <kbd className="hidden font-mono text-xs lg:inline">Ctrl K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] grid place-items-start bg-black/40 px-4 pt-[12vh]"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="card mx-auto w-full max-w-lg overflow-hidden"
            style={{ boxShadow: "var(--shadow)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={input}
              id="palette-search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((a) => Math.min(a + 1, results.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                } else if (e.key === "Enter") go(results[active]);
              }}
              placeholder="Jump to a section or project"
              aria-label="Search sections and projects"
              className="w-full border-b border-line bg-transparent px-4 py-3.5 text-base text-ink outline-none"
            />
            <ul className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Results">
              {results.length === 0 && <li className="px-3 py-3 text-sm text-muted">No matches. Try “invoice” or “booking”.</li>}
              {results.map((r, i) => (
                <li key={r.href} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r)}
                    className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm ${i === active ? "bg-bg" : ""}`}
                  >
                    <span className="font-medium text-ink">{r.label}</span>
                    <span className="font-mono text-xs text-muted">{r.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
