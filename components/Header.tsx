import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import CommandPalette from "./CommandPalette";
import { site } from "@/lib/site";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#process", label: "Process" },
  { href: "/#about", label: "About" },
];

export default function Header() {
  return (
    <header
      className="sticky z-50 border-b border-line backdrop-blur-md"
      style={{ top: "env(safe-area-inset-top, 0px)", background: "color-mix(in srgb, var(--bg) 86%, transparent)" }}
    >
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <span className="font-display text-lg font-bold">{site.name}</span>
          <span className="hidden font-mono text-xs text-muted sm:inline">web + ai</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-6 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted no-underline hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <CommandPalette />
          <ThemeToggle />
          <a href={site.upwork} target="_blank" rel="noopener noreferrer" className="btn hidden !px-3.5 !py-2.5 text-sm sm:inline-flex">
            Hire me
          </a>
        </div>
      </div>
    </header>
  );
}
