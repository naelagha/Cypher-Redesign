import { useState, useEffect } from 'react';
import { StampButton } from '@/components/StampButton';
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
    dropTag: '● FRESH DROP · GUJI',
    cta: { label: 'Shop the drop', href: '/#shop-coffee' },
    cta2: { label: 'See all new releases', href: '/#shop-coffee' },
  },
  {
    id: 'awards',
    accent: '#2E47A6', dark: true, accentColor: '#F3C13C',
    arabic: 'من دبي إلى العالم', kicker: 'From Dubai to the world',
    head: [[{ t: 'Award-winning' }], [{ t: 'specialty.', accent: true }]],
    sub: 'Cup of Excellence lots, a GCA MENA Gold, and a place on the World’s 100 Best.',
    variant: 'awards',
    awards: [
      { label: 'Cup of Excellence ×3', color: '#334FB4' },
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
  const hub = { x: 206, y: 196 };
  const cities = [
    { name: 'Seoul', x: 322, y: 66, anchor: 'end' as const, lx: 308, ly: 70 },
    { name: 'Baghdad', x: 118, y: 120, anchor: 'start' as const, lx: 132, ly: 124 },
    { name: 'Jakarta', x: 318, y: 286, anchor: 'end' as const, lx: 304, ly: 290 },
  ];
  const arc = (c: { x: number; y: number }) =>
    `M${hub.x} ${hub.y} Q${(hub.x + c.x) / 2} ${(hub.y + c.y) / 2 - 46} ${c.x} ${c.y}`;
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 400 340" className="absolute inset-0 h-full w-full">
        {/* dotted world latitude bands */}
        <g fill="rgba(244,235,218,0.18)">
          {[70, 140, 210, 280].map(y =>
            Array.from({ length: 20 }).map((_, i) => <circle key={`${y}-${i}`} cx={14 + i * 19} cy={y} r="1.5" />)
          )}
        </g>
        {/* flight arcs */}
        <g stroke="rgba(244,235,218,0.6)" strokeWidth="1.4" strokeDasharray="2.5 5" fill="none">
          {cities.map(c => <path key={c.name} d={arc(c)} />)}
        </g>
        {/* city nodes */}
        {cities.map(c => (
          <g key={c.name}>
            <circle cx={c.x} cy={c.y} r="6.5" fill="none" stroke={CREAM} strokeWidth="1.5" opacity="0.85" />
            <circle cx={c.x} cy={c.y} r="3.4" fill={GOLD} />
            <text
              x={c.lx} y={c.ly} textAnchor={c.anchor} dominantBaseline="middle"
              className="font-stamp" fill={CREAM}
              style={{ fontSize: '12px', letterSpacing: '0.06em', textTransform: 'uppercase' }}
            >
              {c.name}
            </text>
          </g>
        ))}
        {/* Dubai hub — gold star + bold label */}
        <path
          d={`M${hub.x} ${hub.y - 15} q1.8 10 13 13 q-11.2 3 -13 13 q-1.8 -10 -13 -13 q11.2 -3 13 -13 z`}
          fill={GOLD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round"
        />
        <text
          x={hub.x} y={hub.y + 30} textAnchor="middle" className="font-stamp" fill={CREAM}
          style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}
        >
          Dubai HQ
        </text>
      </svg>
      {/* bespoke award seal, corner */}
      <div className="absolute right-[9%] top-[9%] flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 border-[#F3C13C]/80 bg-[#131009]/40">
        <CyMedal size={34} className="text-[#F3C13C]" />
      </div>
      <CySparkle size={22} color={GOLD} className="absolute left-[12%] bottom-[16%]" />
      <CySparkle size={16} color={CREAM} className="absolute right-[16%] bottom-[12%]" />
    </>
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

  return (
    <section className="relative bg-[#F4EBDB] border-b border-black/15 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 lg:min-h-[600px]">
        {/* Left — message column (cream, consistent across slides) */}
        <div className="lg:col-span-6 px-6 sm:px-10 md:px-14 py-10 sm:py-12 md:py-14 flex flex-col justify-between bg-[#F4EBDB] relative z-10">
          <div key={current} className="cy-hero-text">
            {/* bilingual kicker */}
            <div className="mb-6 flex items-center gap-2.5">
              <span dir="rtl" lang="ar" className="font-arabic text-[16px] font-bold leading-none text-[#334FB4]">
                {slide.arabic}
              </span>
              <span className="text-black/25">/</span>
              <span className="font-stamp text-[11px] font-semibold uppercase tracking-[0.1em] text-[#45494B]">
                {slide.kicker}
              </span>
            </div>

            {/* headline */}
            <h1 className="font-display text-[46px] sm:text-[58px] md:text-[68px] text-black leading-[0.94] uppercase mb-5">
              {slide.head.map((ln, li) => (
                <span key={li} className="block">
                  {ln.map((tok, ti) => (
                    <span key={ti} style={tok.accent ? { color: slide.accentColor } : undefined}>{tok.t}</span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="text-[16px] sm:text-[17px] text-[#45494B] leading-[1.55] max-w-[460px] mb-6">
              {slide.sub}
            </p>

            {/* per-slide extra: decode code-strip / awards chips */}
            {slide.codes && (
              <div className="mb-7 flex flex-wrap gap-x-5 gap-y-2">
                {slide.codes.map(c => (
                  <span key={c.label} className="inline-flex items-center gap-2 font-stamp text-[11px] font-semibold uppercase tracking-[0.03em] text-black">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-black font-stamp text-[12px]">{c.n}</span>
                    {c.label}
                  </span>
                ))}
              </div>
            )}
            {slide.awards && (
              <div className="mb-7 flex flex-wrap gap-2.5">
                {slide.awards.map(a => (
                  <span key={a.label} className="inline-flex items-center gap-2 rounded-[3px] border-2 border-black bg-[#FBF5EA] px-3 py-2 font-stamp text-[10.5px] font-semibold uppercase tracking-[0.02em] text-black shadow-[2px_2px_0_rgba(0,0,0,0.85)]">
                    <span className="h-[10px] w-[10px] rounded-full" style={{ backgroundColor: a.color }} />
                    {a.label}
                  </span>
                ))}
              </div>
            )}

            {/* CTAs */}
            <div className="flex items-center gap-4 flex-wrap">
              <StampButton href={slide.cta.href} tone="ink" size="lg" data-testid="button-hero-cta">
                {slide.cta.label}
              </StampButton>
              <a
                href={slide.cta2.href}
                className="font-stamp text-[11.5px] uppercase tracking-[0.06em] text-black border-b-2 border-black pb-0.5 hover:text-[#334FB4] hover:border-[#334FB4] transition-colors"
              >
                {slide.cta2.label}
              </a>
            </div>
          </div>

          {/* slide switcher */}
          <div className="flex items-center gap-2 mt-10 pt-6 border-t border-black/10">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}: ${s.id}`}
                aria-current={idx === current}
                className="flex h-6 items-center -my-2 py-2 group"
              >
                <span
                  className={`block h-[7px] rounded-[2px] transition-all duration-300 ${
                    idx === current ? 'w-9 bg-black' : 'w-4 bg-black/20 group-hover:bg-black/45'
                  }`}
                />
              </button>
            ))}
            <span className="ml-auto font-stamp text-[11px] uppercase tracking-[0.08em] text-[#45494B]">
              0{current + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        {/* Right — artwork panel (accent per slide) */}
        <div
          key={current}
          className="cy-hero-img lg:col-span-6 relative min-h-[380px] sm:min-h-[440px] lg:min-h-full flex items-center justify-center p-8 sm:p-12 overflow-hidden border-t lg:border-t-0 lg:border-l border-black/15 transition-colors duration-500"
          style={{ backgroundColor: slide.accent }}
        >
          {/* halftone */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: slide.dark ? 0.5 : 0.45,
              backgroundImage: `radial-gradient(${slide.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.11)'} 1px, transparent 1.3px)`,
              backgroundSize: '7px 7px',
            }}
          />
          <div className="absolute inset-5 border border-black/15 rounded-[3px] pointer-events-none" />
          <SlideArt slide={slide} />
        </div>
      </div>
    </section>
  );
}
