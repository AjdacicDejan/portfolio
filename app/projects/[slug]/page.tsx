import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import ProjectArt from "@/components/ProjectArt";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.tagline}. ${p.summary}`,
    openGraph: { title: `${p.name} · ${site.name}`, description: p.tagline, url: `/projects/${p.slug}/` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const isWeb = p.track === "web";
  const accent = isWeb ? "text-web" : "text-ai";

  return (
    <article className="py-10 md:py-16">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[13px] text-muted">
          <Link href="/#projects" className="no-underline hover:text-ink">← All projects</Link>
        </nav>

        <header className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`pill ${isWeb ? "pill-web" : "pill-ai"}`}>{isWeb ? "Full-stack" : "AI / ML"}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">● {p.status}</span>
            </div>
            <h1 className="mb-4 mt-4 text-[clamp(36px,5.5vw,60px)] font-extrabold">{p.name}</h1>
            <p className="max-w-[52ch] text-lg text-muted">{p.tagline}. {p.summary}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="chip bg-surface">{s}</span>
              ))}
            </div>
          </div>
          <div className="card aspect-[16/10] max-w-full overflow-hidden">
            <ProjectArt slug={p.slug} />
          </div>
        </header>

        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_300px]">
          <div className="grid min-w-0 gap-12">
            <section>
              <h2 className="mb-3 text-2xl">The problem</h2>
              <p className="max-w-[65ch] text-muted">{p.problem}</p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl">Approach</h2>
              <ul className="grid max-w-[65ch] gap-2.5">
                {p.approach.map((a) => (
                  <li key={a} className="grid grid-cols-[18px_1fr] gap-2.5">
                    <span className={`mt-2 h-2 w-2 rounded-sm ${isWeb ? "bg-web" : "bg-ai"}`} aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl">Architecture</h2>
              <ol className="flow" aria-label="Data flow, in order">
                {p.architecture.map((s, i) => (
                  <li key={s} className="flex items-center gap-2.5">
                    <span className="flow-step">{s}</span>
                    {i < p.architecture.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="mb-4 text-2xl">Features</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="card px-4 py-3 text-[15px]">{f}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="grid content-start gap-5">
            <div className="card p-5">
              <h2 className="mb-3 font-display text-lg">How success is measured</h2>
              <dl className="grid gap-3">
                {p.success.map((s) => (
                  <div key={s.label} className="border-t border-dashed border-line pt-3 first:border-0 first:pt-0">
                    <dt className="text-sm text-muted">{s.label}</dt>
                    <dd className={`m-0 font-mono text-sm ${accent}`}>{s.target}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card p-5">
              <h2 className="mb-2 font-display text-lg">What it demonstrates</h2>
              <p className="text-[15px] text-muted">{p.shows}</p>
            </div>
            <div className="card p-5">
              <h2 className="mb-2 font-display text-lg">Status</h2>
              <p className="text-[15px] text-muted">
                {p.status === "Live" ? "Live demo and source code are linked below." : "Source code and a live demo will be linked here when the build is finished."}
              </p>
              {(p.demo || p.repo) && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.demo && <a className="btn !py-2.5 text-sm" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}
                  {p.repo && <a className="btn btn-ghost !py-2.5 text-sm" href={p.repo} target="_blank" rel="noopener noreferrer">Source</a>}
                </div>
              )}
            </div>
            <a className="btn" href={site.upwork} target="_blank" rel="noopener noreferrer">Need something like this?</a>
          </aside>
        </div>

        <Link href={`/projects/${next.slug}/`} className="card mt-16 flex items-center justify-between gap-4 p-6 no-underline hover:shadow-[var(--shadow)]">
          <span>
            <span className="eyebrow">Next project</span>
            <span className="mt-2 block font-display text-2xl font-bold">{next.name}</span>
          </span>
          <span aria-hidden="true" className="font-mono text-xl">→</span>
        </Link>
      </div>
    </article>
  );
}
