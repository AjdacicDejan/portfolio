"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, type Track } from "@/lib/projects";
import ProjectArt from "./ProjectArt";

const filters: { key: "all" | Track; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Full-stack" },
  { key: "ai", label: "AI / ML" },
];

export default function ProjectGrid() {
  const [f, setF] = useState<"all" | Track>("all");
  const shown = projects.filter((p) => f === "all" || p.track === f);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="eyebrow">Projects</span>
          <h2 className="mt-2.5 text-[clamp(30px,4vw,44px)] font-bold">Builds in progress</h2>
          <p className="mt-3 max-w-[52ch] text-muted">
            Each project solves a problem clients hire for. Open one to see the plan, architecture and how success is measured.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((x) => (
            <button
              key={x.key}
              id={`filter-${x.key}`}
              type="button"
              aria-pressed={f === x.key}
              onClick={() => setF(x.key)}
              className={`rounded-full border px-3.5 py-2.5 text-sm font-medium ${
                f === x.key ? "border-ink bg-ink text-bg" : "border-line bg-surface text-ink"
              }`}
            >
              {x.label} <span className="font-mono text-xs opacity-70">{x.key === "all" ? projects.length : projects.filter((p) => p.track === x.key).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}/`}
            className="card reveal group flex min-w-0 flex-col overflow-hidden no-underline transition-shadow hover:shadow-[var(--shadow)]"
          >
            <div className="aspect-[16/10] max-w-full overflow-hidden border-b border-line">
              <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                <ProjectArt slug={p.slug} />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className={`pill ${p.track === "web" ? "pill-web" : "pill-ai"}`}>{p.track === "web" ? "Full-stack" : "AI / ML"}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">● {p.status}</span>
              </div>
              <h3 className="text-[21px]">{p.name}</h3>
              <p className="text-[15px] text-muted">{p.summary}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.slice(0, 5).map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-dashed border-line pt-3 font-mono text-[13px]">
                <span className="text-muted">Read the case study</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
