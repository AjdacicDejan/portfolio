// Schematic illustrations of each product, drawn with theme tokens so they work in both themes.
const mono = { fontFamily: "var(--font-mono)" };

export default function ProjectArt({ slug, className = "" }: { slug: string; className?: string }) {
  const common = { viewBox: "0 0 320 200", className: `block h-full w-full ${className}`, role: "img" as const };
  switch (slug) {
    case "clientdesk":
      return (
        <svg {...common} aria-label="ClientDesk dashboard sketch">
          <rect width="320" height="200" fill="var(--web-soft)" />
          <rect x="16" y="16" width="62" height="168" rx="8" fill="var(--surface)" />
          <rect x="26" y="30" width="40" height="6" rx="3" fill="var(--web)" />
          <rect x="26" y="48" width="34" height="5" rx="2.5" fill="var(--line)" />
          <rect x="26" y="62" width="38" height="5" rx="2.5" fill="var(--line)" />
          <rect x="26" y="76" width="30" height="5" rx="2.5" fill="var(--line)" />
          <rect x="88" y="16" width="66" height="44" rx="8" fill="var(--surface)" />
          <rect x="162" y="16" width="66" height="44" rx="8" fill="var(--surface)" />
          <rect x="236" y="16" width="68" height="44" rx="8" fill="var(--surface)" />
          <rect x="98" y="28" width="28" height="10" rx="3" fill="var(--ink)" />
          <rect x="172" y="28" width="22" height="10" rx="3" fill="var(--ink)" />
          <rect x="246" y="28" width="34" height="10" rx="3" fill="var(--web)" />
          <rect x="88" y="68" width="216" height="116" rx="8" fill="var(--surface)" />
          <polyline points="100,160 130,140 160,148 190,118 220,124 250,96 290,86" fill="none" stroke="var(--web)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "slotwise":
      return (
        <svg {...common} aria-label="Slotwise booking calendar sketch">
          <rect width="320" height="200" fill="var(--web-soft)" />
          <rect x="16" y="16" width="288" height="168" rx="10" fill="var(--surface)" />
          <rect x="30" y="30" width="80" height="8" rx="4" fill="var(--ink)" />
          <g fill="var(--line)">
            {[[30, 52], [72, 52], [114, 52], [156, 52], [30, 82], [114, 82], [156, 82], [30, 112], [72, 112], [156, 112]].map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="36" height="24" rx="5" />
            ))}
          </g>
          <rect x="72" y="82" width="36" height="24" rx="5" fill="var(--web)" />
          <rect x="114" y="112" width="36" height="24" rx="5" fill="var(--web)" opacity=".5" />
          <rect x="206" y="52" width="84" height="84" rx="8" fill="var(--web-soft)" />
          <rect x="216" y="64" width="56" height="7" rx="3.5" fill="var(--web)" />
          <rect x="216" y="80" width="44" height="6" rx="3" fill="var(--line)" />
          <rect x="216" y="112" width="64" height="16" rx="5" fill="var(--ink)" />
          <rect x="30" y="150" width="260" height="20" rx="6" fill="var(--bg)" />
        </svg>
      );
    case "metricly":
      return (
        <svg {...common} aria-label="Metricly analytics dashboard sketch">
          <rect width="320" height="200" fill="var(--web-soft)" />
          <rect x="16" y="16" width="288" height="30" rx="8" fill="var(--surface)" />
          <rect x="28" y="27" width="56" height="8" rx="4" fill="var(--ink)" />
          <rect x="246" y="24" width="46" height="14" rx="7" fill="var(--web)" />
          <rect x="16" y="54" width="140" height="130" rx="8" fill="var(--surface)" />
          <g fill="var(--web)">
            <rect x="32" y="130" width="14" height="40" rx="3" />
            <rect x="54" y="112" width="14" height="58" rx="3" />
            <rect x="76" y="120" width="14" height="50" rx="3" />
            <rect x="98" y="96" width="14" height="74" rx="3" />
            <rect x="120" y="84" width="14" height="86" rx="3" />
          </g>
          <rect x="164" y="54" width="140" height="60" rx="8" fill="var(--surface)" />
          <rect x="176" y="68" width="40" height="6" rx="3" fill="var(--line)" />
          <rect x="176" y="84" width="70" height="14" rx="4" fill="var(--ink)" />
          <rect x="164" y="122" width="140" height="62" rx="8" fill="var(--surface)" />
          <circle cx="196" cy="153" r="18" fill="none" stroke="var(--line)" strokeWidth="8" />
          <circle cx="196" cy="153" r="18" fill="none" stroke="var(--web)" strokeWidth="8" strokeDasharray="70 120" transform="rotate(-90 196 153)" />
          <rect x="226" y="144" width="62" height="7" rx="3.5" fill="var(--line)" />
          <rect x="226" y="158" width="44" height="7" rx="3.5" fill="var(--line)" />
        </svg>
      );
    case "invoicelens":
      return (
        <svg {...common} aria-label="InvoiceLens extraction sketch">
          <rect width="320" height="200" fill="var(--ai-soft)" />
          <rect x="24" y="20" width="110" height="160" rx="6" fill="var(--surface)" />
          <rect x="36" y="34" width="50" height="8" rx="4" fill="var(--ink)" />
          <g fill="var(--line)">
            <rect x="36" y="54" width="86" height="5" rx="2.5" />
            <rect x="36" y="66" width="70" height="5" rx="2.5" />
            <rect x="36" y="92" width="86" height="5" rx="2.5" />
            <rect x="36" y="104" width="86" height="5" rx="2.5" />
            <rect x="36" y="116" width="86" height="5" rx="2.5" />
          </g>
          <rect x="32" y="88" width="94" height="38" rx="4" fill="none" stroke="var(--ai)" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="80" y="150" width="44" height="12" rx="3" fill="none" stroke="var(--ai)" strokeWidth="2" />
          <path d="M146 100 h26" stroke="var(--ai)" strokeWidth="3" strokeLinecap="round" />
          <path d="M166 93 l8 7 -8 7" fill="none" stroke="var(--ai)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="186" y="40" width="112" height="120" rx="8" fill="var(--surface)" />
          <g fontSize="9" fill="var(--muted)" style={mono}>
            <text x="196" y="60">vendor</text>
            <text x="196" y="82">date</text>
            <text x="196" y="104">items</text>
            <text x="196" y="126">total</text>
          </g>
          <g fill="var(--ink)">
            <rect x="240" y="53" width="48" height="8" rx="3" />
            <rect x="240" y="75" width="40" height="8" rx="3" />
            <rect x="240" y="97" width="22" height="8" rx="3" />
          </g>
          <rect x="240" y="119" width="46" height="8" rx="3" fill="var(--ai)" />
        </svg>
      );
    case "docschat":
      return (
        <svg {...common} aria-label="DocsChat cited answer sketch">
          <rect width="320" height="200" fill="var(--ai-soft)" />
          <rect x="16" y="16" width="288" height="168" rx="10" fill="var(--surface)" />
          <rect x="32" y="32" width="150" height="26" rx="10" fill="var(--bg)" />
          <rect x="42" y="42" width="110" height="6" rx="3" fill="var(--muted)" />
          <rect x="118" y="68" width="170" height="62" rx="10" fill="var(--ai-soft)" />
          <g fill="var(--ink)">
            <rect x="130" y="80" width="140" height="6" rx="3" />
            <rect x="130" y="92" width="120" height="6" rx="3" />
            <rect x="130" y="104" width="132" height="6" rx="3" />
          </g>
          <rect x="130" y="116" width="54" height="8" rx="4" fill="var(--ai)" />
          <rect x="190" y="116" width="44" height="8" rx="4" fill="var(--ai)" opacity=".55" />
          <rect x="32" y="148" width="256" height="22" rx="11" fill="var(--bg)" />
          <circle cx="276" cy="159" r="7" fill="var(--ai)" />
        </svg>
      );
    default:
      return (
        <svg {...common} aria-label="ShelfScan detection sketch">
          <rect width="320" height="200" fill="var(--ai-soft)" />
          <rect x="16" y="16" width="288" height="168" rx="10" fill="var(--surface)" />
          <g fill="var(--line)">
            <rect x="30" y="62" width="260" height="4" />
            <rect x="30" y="122" width="260" height="4" />
          </g>
          <g fill="var(--bg)" stroke="var(--line)">
            {[[40, 30, 30, 32], [78, 36, 24, 26], [110, 28, 34, 34], [190, 32, 28, 30], [226, 30, 30, 32], [44, 90, 34, 32], [86, 96, 26, 26], [150, 88, 32, 34], [236, 92, 30, 30]].map(([x, y, w, h]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="3" />
            ))}
          </g>
          <g fill="none" stroke="var(--ai)" strokeWidth="2">
            <rect x="106" y="24" width="42" height="42" rx="2" />
            <rect x="146" y="84" width="40" height="42" rx="2" />
            <rect x="40" y="86" width="42" height="40" rx="2" />
            <rect x="188" y="86" width="44" height="40" rx="2" strokeDasharray="4 3" />
          </g>
          <g fontSize="8" fill="var(--ai)" style={mono}>
            <text x="106" y="21">cereal 0.94</text>
            <text x="146" y="81">juice 0.91</text>
            <text x="190" y="141">empty</text>
          </g>
          <rect x="40" y="156" width="96" height="10" rx="4" fill="var(--line)" />
          <rect x="150" y="156" width="140" height="10" rx="4" fill="none" stroke="var(--line)" />
          <rect x="150" y="156" width="78" height="10" rx="4" fill="var(--ai)" opacity=".3" />
        </svg>
      );
  }
}
