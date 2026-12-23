import { useState, useEffect } from 'react';
import { StampButton } from '@/components/StampButton';
import DecodeText from '@/components/DecodeText';
import { TapeStrip } from '@/components/StreetPoster';
import { PALATES } from '@/lib/palate';
import { CySparkle, CyStarburst, CyChecker, CyScallop, CyMedal } from '@/components/icons/cypher';

const GOLD = '#F3C13C';
const CREAM = '#F4EBDB';
const INK = '#131009';
const CHERRY = '#C7332A';

type Tok = { t: string; accent?: boolean };
type Chip = { label: string; color: string };

interface Slide {
  id: string;
  accent: string;          // right-panel background
  dark: boolean;           // dark panel → cream artwork
  accentColor: string;     // headline highlight word colour
  arabic: string;
  kicker: string;
  head: Tok[][];           // headline lines → tokens
  sub: string;
  variant: 'decode' | 'drop' | 'awards' | 'palate';
  bag?: string;
  bagAlt?: string;
  poster?: string;
  dropTag?: string;
  codes?: { n: string; label: string }[];
  awards?: Chip[];
  cta: { label: string; href: string; route?: boolean };
  cta2: { label: string; href: string; route?: boolean };
}

const slides: Slide[] = [
  {
    id: 'decode',
    accent: '#0A8A6F', dark: true, accentColor: '#F3C13C',
    arabic: 'شيفرة', kicker: 'The name is a code',
    head: [[{ t: 'Decode' }], [{ t: 'your ' }, { t: 'cup.', accent: true }]],
    sub: 'Specialty coffee as something to crack — terroir, fermentation, roast.',
    variant: 'decode', bag: '/bags/guji2026.png', bagAlt: 'Guji single origin coffee bag by Cypher',
    poster: '/art/hero-poster-decode.jpg',
    codes: [{ n: '1', label: 'Cipher' }, { n: '٠', label: 'Ṣifr · zero' }, { n: '3', label: 'Cypher · urban' }],
    cta: { label: 'Shop the roastery', href: '/#shop-coffee' },
    cta2: { label: 'Take the quiz', href: '/quiz', route: true },
  },
  {
    id: 'drop',
    accent: '#C7332A', dark: true, accentColor: '#F3C13C',
    arabic: 'حصاد جديد', kicker: 'New harvest · fresh drop',
    head: [[{ t: 'Not your' }], [{ t: 'everyday' }], [{ t: 'coffee.', accent: true }]],
    sub: 'This week: Guji — Ethiopia, natural process, with blueberry, jasmine and dark chocolate. Roasted to order in Al Quoz.',
    variant: 'drop', bag: '/bags/guji2026.png', bagAlt: 'Guji fresh drop coffee bag by Cypher',
    poster: '/art/hero-poster-drop.jpg',
    dropTag: '● FRESH DROP · GUJI',
    cta: { label: 'Shop the drop', href: '/#shop-coffee' },
    cta2: { label: 'See all new releases', href: '/#shop-coffee' },
  },
  {
    id: 'awards',
    accent: '#3B2140', dark: true, accentColor: '#F3C13C',
    arabic: 'من دبي إلى العالم', kicker: 'From Dubai to the world',
    head: [[{ t: 'Award-winning' }], [{ t: 'specialty.', accent: true }]],
    sub: 'Cup of Excellence lots, a GCA MENA Gold, and a place on the World’s 100 Best.',
    variant: 'awards',
    poster: '/art/hero-poster-awards.jpg',
    awards: [
      { label: 'Cup of Excellence ×3', color: '#C96A4A' },
      { label: 'GCA MENA Gold', color: '#F3C13C' },
      { label: "World's 100 Best", color: '#00B18F' },
    ],
    cta: { label: 'Shop award-winners', href: '/#shop-coffee' },
    cta2: { label: 'Our story', href: '/#story' },
  },
  {
    id: 'palate',
    accent: '#E0A91E', dark: false, accentColor: '#C7332A',
    arabic: 'اعرف ذوقك', kicker: 'Know your palate',
    head: [[{ t: 'Find your' }], [{ t: 'palate.', accent: true }]],
    sub: 'Three tiers, from first sip to seasoned — each a stamp of approval.',
    variant: 'palate',
    poster: '/art/hero-poster-palate.jpg',
    cta: { label: 'Take the 60-sec quiz', href: '/quiz', route: true },
    cta2: { label: 'Shop all coffee', href: '/#shop-coffee' },
  },
];

const AUTO_MS = 7000;

/* ── Right-panel artwork per slide — authored Cypher posters ──────────────
   Each panel is composed from the bespoke motif kit (starburst, sparkle,
   checker, scallop) the way @by_cypher builds its graphics, so the bag sits
   inside a designed frame instead of floating on a flat tile. */

function HeroBag({ bag, alt, w = 'w-[200px] sm:w-[248px] md:w-[266px]' }: { bag: string; alt?: string; w?: string }) {
  return (
    <div className="cy-hero-float absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-[47%]">
      <img
        src={bag}
        width={300}
        height={400}
        alt={alt}
        loading="eager"
        className={`${w} h-auto object-contain drop-shadow-[0_18px_26px_rgba(0,0,0,0.48)]`}
      />
    </div>
  );
}

function SlideArt({ slide }: { slide: Slide }) {
  return (
    <div className="absolute inset-0 z-10 overflow-hidden">
      {/* ── DECODE — engraved arch + starburst halo + cipher sparkles ── */}
      {slide.variant === 'decode' && (
        <>
          <CyStarburst
            size={500} points={22} color="rgba(244,235,218,0.085)"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          <svg
            aria-hidden="true" viewBox="0 0 400 480" preserveAspectRatio="xMidYMax meet"
            className="absolute left-1/2 top-[8%] h-[92%] w-[82%] -translate-x-1/2"
            style={{ color: 'rgba(244,235,218,0.55)' }}
          >
            <g fill="none" stroke="currentColor">
              <path d="M70 480 L70 196 A130 130 0 0 1 330 196 L330 480" strokeWidth="2.2" />
              <path d="M92 480 L92 202 A108 108 0 0 1 308 202 L308 480" strokeWidth="1" opacity="0.7" />
            </g>
          </svg>
          {slide.bag && <HeroBag bag={slide.bag} alt={slide.bagAlt} />}
          <CySparkle size={40} color={GOLD} outline={INK} className="absolute left-[11%] top-[13%]" />
          <CySparkle size={24} color={CREAM} className="absolute right-[13%] top-[21%]" />
          <CySparkle size={18} color={GOLD} className="absolute right-[17%] bottom-[24%]" />
          <CyChecker cells={22} cell={13} color="rgba(246,181,11,0.95)" className="absolute bottom-0 left-0 h-[16px] w-full" />
        </>
      )}

      {/* ── DROP — bold gold starburst behind the featured bag ── */}
      {slide.variant === 'drop' && (
        <>
          <CyStarburst
            size={560} points={18} color={GOLD}
            className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2"
          />
          <div className="absolute left-1/2 top-[46%] h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C7332A]/70 blur-[2px]" />
          {slide.bag && <HeroBag bag={slide.bag} alt={slide.bagAlt} />}
          {slide.dropTag && (
            <div className="absolute left-1/2 top-[7%] z-20 -translate-x-1/2 rounded-[2px] border-2 border-black bg-[#131009] px-3 py-1.5 font-stamp text-[11px] uppercase tracking-[0.06em] text-white shadow-[2px_2px_0_rgba(0,0,0,0.5)] whitespace-nowrap">
              {slide.dropTag}
            </div>
          )}
          <CySparkle size={34} color={CREAM} outline={INK} className="absolute left-[13%] top-[20%]" />
          <CySparkle size={22} color={CREAM} className="absolute right-[15%] bottom-[28%]" />
          <CyScallop scallops={14} r={13} color={CREAM} className="absolute bottom-0 left-0 h-[18px] w-full" />
        </>
      )}

      {/* ── AWARDS — global dispatch map, labels aligned to nodes in-SVG ── */}
      {slide.variant === 'awards' && <AwardsMap />}

      {/* ── PALATE — the three real seals, enriched with motifs ── */}
      {slide.variant === 'palate' && (
        <>
          <CyStarburst
            size={460} points={20} color="rgba(19,16,9,0.05)"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-end justify-center gap-4 sm:gap-6">
            {(['headstart', 'coffisticated', 'nobility'] as const).map(k => (
              <div key={k} className="text-center">
                <img
                  src={PALATES[k].seal}
                  alt={`${PALATES[k].name} — ${PALATES[k].tagline}`}
                  className="w-[88px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.25)] sm:w-[112px]"
                  loading="lazy"
                />
                <div className="mt-2 font-stamp text-[10.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  {PALATES[k].name}
                </div>
              </div>
            ))}
          </div>
          <CySparkle size={32} color={CHERRY} outline={INK} className="absolute left-[12%] top-[15%]" />
          <CySparkle size={20} color={INK} className="absolute right-[14%] top-[22%]" />
          <CyChecker cells={22} cell={13} color="rgba(19,16,9,0.85)" className="absolute bottom-0 left-0 h-[16px] w-full" />
        </>
      )}
    </div>
  );
}

/* Dispatch map — nodes, arcs and labels share one SVG coordinate system,
   so the city names are guaranteed aligned to their pins. */
function AwardsMap() {
  /* Dubai at the centre of a global orbit — the roastery's real reach: origins
     it sources and cities it has shown in, as stamped nodes on dashed orbit
     rings around a gold Dubai sun. Engraved/poster language, not a data map. */
  const cx = 210, cy = 198;
  const CREAM = '#F4EBDB', GOLD = '#F3C13C', INK = '#131009';
  const star = (x: number, y: number, s: number) =>
    `M${x} ${y - s} q${s * 0.12} ${s * 0.66} ${s * 0.8} ${s * 0.8} q${-s * 0.68} ${s * 0.14} ${-s * 0.8} ${s * 0.8} q${-s * 0.12} ${-s * 0.66} ${-s * 0.8} ${-s * 0.8} q${s * 0.68} ${-s * 0.14} ${s * 0.8} ${-s * 0.8} z`;
  const burst = (x: number, y: number, rO: number, rI: number, pts: number) => {
    let d = '';
    for (let i = 0; i < pts * 2; i++) {
      const r = i % 2 === 0 ? rO : rI;
      const a = (Math.PI * i) / pts - Math.PI / 2;
      d += `${i === 0 ? 'M' : 'L'}${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)} `;
    }
    return d + 'Z';
  };
  type ReachNode = { label: string; r: number; deg: number; flag?: string[] };
  const nodes: ReachNode[] = [
    { label: 'SEOUL', r: 108, deg: -90 },
    { label: 'JAKARTA', r: 108, deg: 40 },
    { label: 'BAGHDAD', r: 108, deg: 150 },
    { label: 'KENYA', r: 172, deg: -32, flag: ['#000000', '#BB0000', '#006600'] },
    { label: 'COLOMBIA', r: 172, deg: 92, flag: ['#FCD116', '#003893', '#CE1126'] },
    { label: 'PANAMA', r: 172, deg: 216, flag: ['#D21034', '#005293'] },
  ];
  const pt = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, a };
  };
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 420 420" className="relative h-[97%] max-h-[590px] w-auto" aria-hidden="true">
        {/* orbit rings */}
        <circle cx={cx} cy={cy} r={108} fill="none" stroke={CREAM} strokeWidth="2" strokeDasharray="1.5 10" opacity="0.5" />
        <circle cx={cx} cy={cy} r={172} fill="none" stroke={CREAM} strokeWidth="2" strokeDasharray="1.5 10" opacity="0.38" />
        {/* radial dispatch lines */}
        {nodes.map(n => {
          const p = pt(n.r, n.deg);
          return <line key={'l' + n.label} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={CREAM} strokeWidth="1.3" strokeDasharray="2 6" opacity="0.3" />;
        })}
        {/* nodes + labels */}
        {nodes.map(n => {
          const p = pt(n.r, n.deg);
          const right = Math.cos(p.a) >= -0.2;
          const lx = p.x + (right ? 14 : -14);
          return (
            <g key={n.label}>
              <circle cx={p.x} cy={p.y} r="7.5" fill={CREAM} stroke={INK} strokeWidth="2" />
              <circle cx={p.x} cy={p.y} r="3.1" fill={GOLD} />
              {n.flag && (
                <g>
                  {n.flag.map((c, i) => (
                    <rect key={i} x={(right ? lx : lx - 14) + i * (14 / n.flag!.length)} y={p.y - 15} width={14 / n.flag!.length} height="9.5" fill={c} />
                  ))}
                  <rect x={right ? lx : lx - 14} y={p.y - 15} width="14" height="9.5" fill="none" stroke={INK} strokeWidth="0.9" />
                </g>
              )}
              <text
                x={lx} y={n.flag ? p.y + 7 : p.y + 5}
                textAnchor={right ? 'start' : 'end'}
                fill={CREAM}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 600, letterSpacing: '0.04em' }}
              >
                {n.label}
              </text>
            </g>
          );
        })}
        {/* Dubai sun halo + hub */}
        <path d={burst(cx, cy, 52, 34, 16)} fill={GOLD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <circle cx={cx} cy={cy} r="21" fill={GOLD} stroke={INK} strokeWidth="2.4" />
        <path d={star(cx, cy, 14)} fill={INK} />
        <text x={cx} y={cy + 76} textAnchor="middle" fill={CREAM} style={{ fontFamily: 'var(--font-display)', fontSize: '19px', letterSpacing: '0.01em' }}>DUBAI</text>
        <text x={cx} y={cy + 92} textAnchor="middle" fill={CREAM} style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', letterSpacing: '0.24em', opacity: 0.75 }}>ROASTED HERE</text>
      </svg>
      {/* award medal badge, corner */}
      <div className="absolute right-[7%] top-[9%] flex h-[62px] w-[62px] items-center justify-center rounded-full border-2 border-[#F3C13C] bg-[#131009]/35 backdrop-blur-[1px]">
        <CyMedal size={36} className="text-[#F3C13C]" />
      </div>
      <CySparkle size={22} color={CREAM} outline={INK} className="absolute left-[10%] top-[18%]" />
      <CySparkle size={15} color={GOLD} className="absolute right-[14%] bottom-[13%]" />
    </div>
  );
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    slides.forEach(s => { if (s.bag) { const img = new Image(); img.src = s.bag; } });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(prev => (prev + 1) % slides.length), AUTO_MS);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];
  const onDark = slide.dark;
  const textMain = onDark ? CREAM : INK;
  const textSub = onDark ? 'rgba(244,235,219,0.82)' : 'rgba(19,16,9,0.74)';
  const hairline = onDark ? 'rgba(244,235,219,0.26)' : 'rgba(19,16,9,0.20)';
  const dotCol = onDark ? 'rgba(244,235,219,0.30)' : 'rgba(19,16,9,0.24)';

  return (
    <section
      className="relative overflow-hidden border-b border-black/20 transition-colors duration-700"
      style={{ backgroundColor: slide.accent }}
    >
      {/* halftone texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: onDark ? 0.5 : 0.4,
          backgroundImage: `radial-gradient(${onDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.10)'} 1px, transparent 1.3px)`,
          backgroundSize: '7px 7px',
        }}
      />
      {/* printed-poster edge frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[4px] sm:inset-5" style={{ border: `1px solid ${hairline}` }} />

      {/* oversized Arabic calligraphy as a hero graphic, stacked behind the headline */}
      <div
        key={`ar-${current}`}
        aria-hidden="true"
        dir="rtl"
        lang="ar"
        className="cy-hero-ar pointer-events-none absolute left-[-4%] top-[4%] select-none sm:top-[0%] lg:left-[-2%]"
        style={{
          fontFamily: 'var(--font-arabic)',
          fontWeight: 700,
          fontSize: 'clamp(150px, 27vw, 430px)',
          lineHeight: 0.8,
          color: textMain,
          opacity: onDark ? 0.08 : 0.11,
          whiteSpace: 'nowrap',
        }}
      >
        {slide.arabic}
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-8 px-6 py-12 sm:px-10 md:px-14 lg:grid-cols-12 lg:gap-6 lg:py-0 lg:min-h-[86vh] lg:max-h-[880px]">
        {/* content */}
        <div key={`txt-${current}`} className="cy-hero-text relative z-10 lg:col-span-6 lg:py-16">
          {/* bilingual line */}
          <div className="mb-6 flex items-baseline gap-3">
            <span dir="rtl" lang="ar" className="font-arabic text-[18px] font-bold leading-none" style={{ color: onDark ? GOLD : CHERRY }}>
              {slide.arabic}
            </span>
            <span className="h-[13px] w-px" style={{ backgroundColor: hairline }} />
            <span className="text-[13.5px] font-medium leading-none" style={{ color: textSub }}>
              {slide.kicker}
            </span>
          </div>

          {/* headline — decodes on each slide (the brand's own "coded messages") */}
          <h1
            className="mb-6 font-display text-[52px] uppercase leading-[0.84] tracking-[-0.035em] sm:text-[72px] md:text-[88px] lg:text-[100px]"
            style={{ color: textMain, textShadow: onDark ? '3px 3px 0 rgba(0,0,0,0.26)' : '3px 3px 0 rgba(0,0,0,0.12)' }}
          >
            {slide.head.map((ln, li) => (
              <span key={li} className="block">
                {li === 0
                  ? ln.map((tok, ti) => (
                      <DecodeText key={`${current}-${ti}`} as="span" text={tok.t} trigger="view" duration={740} />
                    ))
                  : ln.map((tok, ti) =>
                      tok.accent ? (
                        <span key={ti} className="relative inline-block" style={{ color: slide.accentColor }}>
                          {tok.t}
                          {/* struck marker underline — the key word is highlighted, not just coloured.
                              A touch heavier on light backgrounds so the accent reads there too. */}
                          <span
                            aria-hidden="true"
                            className={`absolute inset-x-[0.02em] bottom-[0.12em] block -rotate-[1.2deg] rounded-full ${onDark ? 'h-[0.07em]' : 'h-[0.09em]'}`}
                            style={{ backgroundColor: slide.accentColor, opacity: onDark ? 0.55 : 0.85 }}
                          />
                        </span>
                      ) : (
                        <span key={ti}>{tok.t}</span>
                      )
                    )}
              </span>
            ))}
          </h1>

          <p className="mb-8 max-w-[440px] text-[16px] leading-[1.5] sm:text-[17.5px]" style={{ color: textSub }}>
            {slide.sub}
          </p>

          {slide.awards && (
            <div className="mb-8 flex flex-wrap gap-2.5">
              {slide.awards.map(a => (
                <span key={a.label} className="inline-flex items-center gap-2 rounded-[3px] border-2 border-black bg-[#FBF5EA] px-3 py-2 font-stamp text-[10.5px] font-semibold uppercase tracking-[0.02em] text-black shadow-[2px_2px_0_rgba(0,0,0,0.85)]">
                  <span className="h-[10px] w-[10px] rounded-full" style={{ backgroundColor: a.color }} />
                  {a.label}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <StampButton href={slide.cta.href} tone={onDark ? 'cream' : 'ink'} size="lg" data-testid="button-hero-cta">
              {slide.cta.label}
            </StampButton>
            <a
              href={slide.cta2.href}
              className="font-stamp text-[11.5px] uppercase tracking-[0.06em] pb-0.5 transition-opacity hover:opacity-70"
              style={{ color: textMain, borderBottom: `2px solid ${textMain}` }}
            >
              {slide.cta2.label}
            </a>
          </div>

          {/* slide switcher */}
          <div className="mt-10 flex items-center gap-2 border-t pt-6" style={{ borderColor: hairline }}>
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}: ${s.id}`}
                aria-current={idx === current}
                className="group flex h-6 items-center -my-2 py-2"
              >
                <span
                  className="block h-[7px] rounded-[2px] transition-all duration-300"
                  style={idx === current ? { width: 36, backgroundColor: textMain } : { width: 16, backgroundColor: dotCol }}
                />
              </button>
            ))}
            <span className="ml-auto font-stamp text-[11px] uppercase tracking-[0.08em]" style={{ color: textSub }}>
              0{current + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        {/* art — a generated Cypher poster taped up, or the motif panel */}
        <div key={`art-${current}`} className="cy-hero-img relative min-h-[360px] overflow-visible sm:min-h-[440px] lg:col-span-6 lg:min-h-[620px]">
          {slide.poster ? (
            <div className="relative flex h-full items-center justify-center py-2">
              <TapeStrip className="absolute left-[14%] top-[1%] z-20" w={110} rotate={-16} />
              <TapeStrip className="absolute right-[15%] top-[2%] z-20" w={98} rotate={13} />
              <img
                src={slide.poster}
                alt="Cypher poster artwork"
                loading="eager"
                className="max-h-[560px] w-auto max-w-[94%] rounded-[3px] border-2 border-black object-contain shadow-[8px_10px_0_rgba(0,0,0,0.35)] [transform:rotate(-1.2deg)]"
              />
            </div>
          ) : (
            <SlideArt slide={slide} />
          )}
        </div>
      </div>
    </section>
  );
}
