import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="py-10 text-sm text-muted">
      <div className="wrap flex flex-wrap justify-between gap-3">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="font-mono">Built with Next.js, TypeScript and Tailwind CSS</span>
      </div>
    </footer>
  );
}
