import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className="mb-4 mt-3 text-[clamp(36px,5vw,56px)] font-extrabold">This page doesn&apos;t exist.</h1>
        <p className="mb-7 max-w-[52ch] text-muted">The link may be old or mistyped. Everything else is one click away.</p>
        <Link className="btn" href="/">Back to the homepage</Link>
      </div>
    </section>
  );
}
