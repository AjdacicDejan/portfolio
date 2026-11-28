import Image from "next/image";
import photo from "@/public/dejan.jpg";
import ProjectGrid from "@/components/ProjectGrid";
import { site, services, workflow, stack, education } from "@/lib/site";

const facts = [
  { t: "Full-stack", s: "MVPs, SaaS, dashboards" },
  { t: "AI / ML", s: "LLMs, NLP, Computer Vision" },
  { t: "UI/UX design", s: "Figma to production" },
  { t: "CET timezone", s: "Overlap with EU and US East" },
];

const tickerItems = [...stack.Web, ...stack["AI / ML"]];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="py-10 md:py-[72px]">
        <div className="wrap grid items-center gap-12 md:grid-cols-[1.35fr_.9fr]">
          <div>
            <span className="status-dot rise">Available for new projects · CET</span>
            <h1 className="rise rise-2 mb-5 mt-4 text-[clamp(38px,6vw,68px)] font-extrabold leading-[1.02]">
              I build <span className="text-web">web apps</span> and the <span className="text-ai">AI</span> that runs inside them.
            </h1>
            <p className="rise rise-3 mb-7 max-w-[56ch] text-lg text-muted">
              Full-stack developer and AI/ML engineer. I take products from idea to a deployed app: the interface your users see, the
              backend and database, and the models behind it. Currently doing a Master&apos;s in AI/ML, focused on NLP and Computer Vision.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="btn" href="#projects">See projects</a>
              <a className="btn btn-ghost" href={site.upwork} target="_blank" rel="noopener noreferrer">Hire me on Upwork</a>
            </div>
          </div>

          <div className="relative w-[min(100%,280px)] justify-self-start md:w-[min(100%,360px)] md:justify-self-center">
            <div className="aspect-[4/5] max-w-full overflow-hidden rounded-[22px] border border-line">
              <Image src={photo} alt={`Portrait of ${site.name}`} priority placeholder="blur" className="h-full w-full object-cover" sizes="(max-width: 768px) 280px, 360px" />
            </div>
            <div className="card absolute bottom-4 left-2 md:bottom-12 px-3 py-2.5 font-mono text-xs text-web md:-left-5" style={{ boxShadow: "var(--shadow)" }}>
              <span className="block text-[11px] text-muted">web</span>Next.js · Supabase · Stripe
            </div>
            <div className="card absolute bottom-20 right-2 md:bottom-32 px-3 py-2.5 font-mono text-xs text-ai md:-right-4" style={{ boxShadow: "var(--shadow)" }}>
              <span className="block text-[11px] text-muted">ai/ml</span>PyTorch · LLMs · OpenCV
            </div>
          </div>
        </div>
      </section>

      {/* Facts */}
      <div className="border-y border-line bg-surface">
        <div className="wrap grid grid-cols-2 gap-x-4 md:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.t}
              className={`py-5 ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-5" : ""}`}
            >
              <strong className="block font-display text-xl">{f.t}</strong>
              <span className="text-sm text-muted">{f.s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stack ticker */}
      <div className="ticker py-5" aria-label="Technologies I use">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span key={`${t}-${i}`} className="chip whitespace-nowrap bg-surface" aria-hidden={i >= tickerItems.length}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-16 md:py-20">
        <div className="wrap">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="eyebrow">What I do</span>
              <h2 className="mt-2.5 text-[clamp(30px,4vw,44px)] font-bold">Two tracks, one engineer</h2>
            </div>
            <p className="max-w-[52ch] text-muted">
              Most teams hire a web developer and an ML engineer separately, then spend weeks connecting their work. I do both, so the AI
              ships inside a product people can actually use.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {(["web", "ai"] as const).map((k) => {
              const s = services[k];
              return (
                <div key={k} className="card reveal min-w-0 p-7">
                  <span className={`pill ${k === "web" ? "pill-web" : "pill-ai"}`}>{s.label}</span>
                  <h3 className="mb-2 mt-3 text-2xl">{s.title}</h3>
                  <p className="mb-4 text-muted">{s.intro}</p>
                  <ul className="grid gap-2.5">
                    {s.items.map((it) => (
                      <li key={it} className="grid grid-cols-[18px_1fr] gap-2.5">
                        <span className={`mt-2 h-2 w-2 rounded-sm ${k === "web" ? "bg-web" : "bg-ai"}`} aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="pb-16 md:pb-20">
        <div className="wrap">
          <ProjectGrid />
        </div>
      </section>

      {/* Process */}
      <section id="process" className="pb-16 md:pb-20">
        <div className="wrap">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="eyebrow">Process</span>
              <h2 className="mt-2.5 text-[clamp(30px,4vw,44px)] font-bold">How a project runs</h2>
            </div>
            <p className="max-w-[52ch] text-muted">The same four steps for a web app or an ML model. You always know what&apos;s done, what&apos;s next and what it costs.</p>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((w, i) => (
              <li key={w.title} className="reveal min-w-0 border-t-2 border-ink pt-4">
                <span className="font-mono text-[13px] text-muted">Step {i + 1}</span>
                <h3 className="mb-1.5 mt-2.5 text-xl">{w.title}</h3>
                <p className="text-[15px] text-muted">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="pb-16 md:pb-20">
        <div className="wrap">
          <span className="eyebrow">Toolbox</span>
          <h2 className="mb-9 mt-2.5 text-[clamp(30px,4vw,44px)] font-bold">Stack</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {Object.entries(stack).map(([group, list]) => (
              <div key={group} className="card reveal min-w-0 p-6">
                <h3 className="mb-3 text-lg">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {list.map((t) => (
                    <li key={t} className="rounded-lg border border-line bg-bg px-2.5 py-2 font-mono text-[13px] leading-none">{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="pb-16 md:pb-20">
        <div className="wrap">
          <span className="eyebrow">About</span>
          <h2 className="mb-9 mt-2.5 text-[clamp(30px,4vw,44px)] font-bold">Engineer with a designer&apos;s eye</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="grid max-w-[62ch] gap-3.5">
              <p>
                I started out designing and building websites, which taught me that users judge a product by how it feels in the first ten
                seconds. Today I build full-stack web apps and machine learning systems, and I bring the same care for usability to both.
              </p>
              <p>
                My Master&apos;s studies focus on Natural Language Processing and Computer Vision, so I know how models work under the hood, how
                to evaluate them honestly, and when a simpler solution is the better one.
              </p>
              <p>I work in English, from Serbia (CET), with good overlap for clients in Europe and on the US East Coast.</p>
            </div>
            <div className="grid gap-3.5">
              {education.map((e) => (
                <div key={e.title} className="card px-5 py-4">
                  <b className="block font-semibold">{e.title}</b>
                  <span className="text-sm text-muted">{e.meta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="pb-6">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-[22px] bg-ink p-7 text-bg md:grid-cols-[1.2fr_1fr] md:p-12">
            <div>
              <h2 className="text-[clamp(30px,4vw,46px)]">Have a product or a model in mind?</h2>
              <p className="mt-3 opacity-75">
                Send a short description of what you want to build. I&apos;ll reply with questions, a rough plan and an estimate, usually within a
                few hours.
              </p>
            </div>
            <a className="btn !border-bg !bg-bg !text-ink" href={site.upwork} target="_blank" rel="noopener noreferrer">
              Hire me on Upwork
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
