import { Palate, PalateKey } from '@/lib/palate';

/* ── Tier glyphs (engraved line-art, centred in a 100×100 field) ───────── */
function Glyph({ k }: { k: PalateKey }) {
  if (k === 'headstart') {
    // Rocket — the approachable "start here" palate
    return (
      <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 31 C44 37 42 48 43 55 L57 55 C58 48 56 37 50 31 Z" />
        <circle cx="50" cy="43" r="3.2" />
        <path d="M43 52 L38 60 L44 56 Z" />
        <path d="M57 52 L62 60 L56 56 Z" />
        <path d="M47 56 Q50 63 53 56" strokeWidth="1.6" />
      </g>
    );
  }
  if (k === 'coffisticated') {
    // Cup + steam — "you taste the difference"
    return (
      <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M41 46 H59 L57 57 A7 7 0 0 1 43 57 Z" />
        <path d="M59 48 A4.5 4.5 0 0 1 59 56" strokeWidth="1.7" />
        <path d="M38 61 H60" />
        <path d="M47 41 Q44.5 37.5 47 34" strokeWidth="1.6" />
        <path d="M53 41 Q55.5 37.5 53 34" strokeWidth="1.6" />
      </g>
    );
  }
  // Nobility — mountains + sun, "the seasoned palate"
  return (
    <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="54" cy="37" r="3.4" />
      <path d="M37 59 L48 43 L55 51 L61 45 L66 59 Z" />
      <path d="M48 43 L51 48 M61 45 L58 50" strokeWidth="1.3" />
    </g>
  );
}

interface PalateSealProps {
  palate: Palate;
  size?: number;
  className?: string;
}

/** Circular engraved wax-seal crest — name + tagline curved around a tier glyph. */
export function PalateSeal({ palate, size = 64, className = '' }: PalateSealProps) {
  const uid = `seal-${palate.key}`;
  const ring = `${palate.name}`.toUpperCase();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={`${palate.name} palate — ${palate.tagline}`}
      style={{ color: palate.color }}
    >
      <defs>
        {/* top arc (left→right over the crown) for the name */}
        <path id={`${uid}-top`} d="M20 50 A30 30 0 0 1 80 50" fill="none" />
        {/* bottom arc (left→right along the base) for the tagline */}
        <path id={`${uid}-bot`} d="M22 54 A28 28 0 0 0 78 54" fill="none" />
      </defs>

      {/* paper disc so the seal reads on the coloured arc */}
      <circle cx="50" cy="50" r="47" fill="#FBF5EA" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="50" r="41.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />

      {/* curved lettering */}
      <text
        fontFamily="'DM Mono','Archivo',monospace"
        fontSize="8.2"
        fontWeight={600}
        letterSpacing="1.2"
        fill="currentColor"
      >
        <textPath href={`#${uid}-top`} startOffset="50%" textAnchor="middle">
          {ring}
        </textPath>
      </text>
      <text
        fontFamily="'DM Mono','Archivo',monospace"
        fontSize="5.4"
        letterSpacing="0.6"
        fill="currentColor"
        opacity="0.85"
      >
        <textPath href={`#${uid}-bot`} startOffset="50%" textAnchor="middle">
          {palate.tagline.toUpperCase()}
        </textPath>
      </text>

      {/* side dots as banner stops */}
      <circle cx="16.5" cy="50" r="1.4" fill="currentColor" />
      <circle cx="83.5" cy="50" r="1.4" fill="currentColor" />

      <Glyph k={palate.key} />
    </svg>
  );
}

/** Small inline palate mention for the info row — glyph chip + name. */
export function PalateLabel({ palate }: { palate: Palate }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 font-stamp text-[10px] font-semibold uppercase tracking-[0.07em]"
      style={{ color: palate.color }}
    >
      <svg width="15" height="15" viewBox="0 0 100 100" aria-hidden="true" style={{ color: palate.color }}>
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="5" />
        <g transform="scale(0.92) translate(4 4)">
          <Glyph k={palate.key} />
        </g>
      </svg>
      {palate.name}
    </span>
  );
}
