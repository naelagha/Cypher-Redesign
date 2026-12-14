import { useState, useEffect } from 'react';
import { StampButton } from '@/components/StampButton';
import { PALATES } from '@/lib/palate';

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
    accent: '#0E4D3C', dark: true, accentColor: '#F6B50B',
    arabic: 'شيفرة', kicker: 'The name is a code',
    head: [[{ t: 'Decode' }], [{ t: 'your ' }, { t: 'cup.', accent: true }]],
    sub: 'Specialty coffee as something to crack — terroir, fermentation, roast.',
    variant: 'decode', bag: '/bags/chanzo.png', bagAlt: 'Chanzo single origin coffee bag by Cypher',
    codes: [{ n: '1', label: 'Cipher' }, { n: '٠', label: 'Ṣifr · zero' }, { n: '3', label: 'Cypher · urban' }],
    cta: { label: 'Shop the roastery', href: '/#shop-coffee' },
    cta2: { label: 'Take the quiz', href: '/quiz', route: true },
  },
  {
    id: 'drop',
    accent: '#C7332A', dark: true, accentColor: '#F6B50B',
    arabic: 'حصاد جديد', kicker: 'New harvest · fresh drop',
    head: [[{ t: 'Not your' }], [{ t: 'everyday' }], [{ t: 'coffee.', accent: true }]],
    sub: 'This week: Chanzo — Uganda, washed, bright and tea-like. Roasted to order in Al Quoz.',
    variant: 'drop', bag: '/bags/chanzo.png', bagAlt: 'Chanzo fresh drop coffee bag by Cypher',
    dropTag: '● FRESH DROP · CHANZO',
    cta: { label: 'Shop the drop', href: '/#shop-coffee' },
    cta2: { label: 'See all new releases', href: '/#shop-coffee' },
  },
  {
    id: 'awards',
    accent: '#2E47A6', dark: true, accentColor: '#F6B50B',
    arabic: 'من دبي إلى العالم', kicker: 'From Dubai to the world',
    head: [[{ t: 'Award-winning' }], [{ t: 'specialty.', accent: true }]],
    sub: 'Cup of Excellence lots, a GCA MENA Gold, and a place on the World’s 100 Best.',
    variant: 'awards', bag: '/bags/ruby.png', bagAlt: 'Ruby award-winning coffee bag by Cypher',
    awards: [
      { label: 'Cup of Excellence ×3', color: '#334FB4' },
      { label: 'GCA MENA Gold', color: '#F6B50B' },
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

/* ── Right-panel artwork per slide ─────────────────────────────────────── */
function SlideArt({ slide }: { slide: Slide }) {
  const line = slide.dark ? 'rgba(244,235,218,0.85)' : 'rgba(23,22,15,0.3)';

  if (slide.variant === 'palate') {
    return (
      <div className="relative z-10 flex items-end justify-center gap-4 sm:gap-6">
        {(['headstart', 'coffisticated', 'nobility'] as const).map(k => (
          <div key={k} className="text-center">
            <img
              src={PALATES[k].seal}
              alt={`${PALATES[k].name} — ${PALATES[k].tagline}`}
              className="w-[92px] sm:w-[118px] rounded-[4px] border-2 border-black/25"
              loading="lazy"
            />
            <div className="mt-2 font-stamp text-[10.5px] font-semibold uppercase tracking-[0.04em] text-black">
              {PALATES[k].name}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative z-10 flex flex-col items-center">
      {/* decode → engraved arch; drop → sunburst; awards → flight map */}
      {slide.variant === 'decode' && (
        <svg aria-hidden="true" viewBox="0 0 400 480" preserveAspectRatio="xMidYMax meet" className="pointer-events-none absolute -inset-x-10 inset-y-0 m-auto h-[115%] w-[115%]" style={{ color: line }}>
          <g fill="none" stroke="currentColor">
            {Array.from({ length: 21 }).map((_, i) => {
              const a = Math.PI * (i / 20);
              return <line key={i} x1="200" y1="210" x2={200 - Math.cos(a) * 300} y2={210 - Math.sin(a) * 300} strokeWidth="0.7" opacity="0.55" />;
            })}
            <path d="M86 480 L86 206 A114 114 0 0 1 314 206 L314 480" strokeWidth="1.6" />
            <path d="M104 480 L104 210 A96 96 0 0 1 296 210 L296 480" strokeWidth="0.9" />
          </g>
        </svg>
      )}
      {slide.variant === 'drop' && (
        <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 m-auto h-[130%] w-[130%]" style={{ color: 'rgba(246,181,11,0.4)' }}>
          <g stroke="currentColor" strokeWidth="0.7" fill="none">
            {Array.from({ length: 72 }).map((_, i) => {
              const a = (i * 5 * Math.PI) / 180;
              return <line key={i} x1={100 + Math.cos(a) * 26} y1={100 + Math.sin(a) * 26} x2={100 + Math.cos(a) * 100} y2={100 + Math.sin(a) * 100} />;
            })}
          </g>
        </svg>
      )}
      {slide.variant === 'awards' && (
        <>
          <svg aria-hidden="true" viewBox="0 0 400 480" className="pointer-events-none absolute inset-0 h-full w-full" style={{ color: 'rgba(244,235,218,0.5)' }}>
            {(() => {
              const pts = [[60, 90], [340, 170], [50, 360], [350, 420], [200, 250]];
              const paths = [];
              for (let i = 0; i < pts.length; i++)
                for (let j = i + 1; j < pts.length; j++)
                  paths.push(`M${pts[i][0]} ${pts[i][1]} Q${(pts[i][0] + pts[j][0]) / 2} ${(pts[i][1] + pts[j][1]) / 2 - 30} ${pts[j][0]} ${pts[j][1]}`);
              return (
                <>
                  <g stroke="currentColor" strokeWidth="1" strokeDasharray="4 5" fill="none" opacity="0.6">
                    {paths.map((d, i) => <path key={i} d={d} />)}
                  </g>
                  <g fill="currentColor">{pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="2.4" />)}</g>
                </>
              );
            })()}
          </svg>
          {[['Seoul', 'top-[12%] left-[10%]'], ['Baghdad', 'top-[34%] right-[11%]'], ['Jakarta', 'bottom-[20%] left-[8%]'], ['Dubai HQ', 'bottom-[9%] right-[10%]']].map(([c, pos]) => (
            <span key={c} className={`absolute z-20 flex items-center gap-1.5 font-stamp text-[9.5px] uppercase tracking-[0.05em] text-[#FBF5EA] ${pos}`}>
              <span className="h-[7px] w-[7px] rounded-full bg-[#F6B50B]" />{c}
            </span>
          ))}
        </>
      )}

      {slide.dropTag && (
        <div className="absolute top-2 left-1/2 z-20 -translate-x-1/2 rounded-[2px] bg-[#131009] px-2.5 py-1 font-stamp text-[10px] uppercase tracking-[0.05em] text-white whitespace-nowrap">
          {slide.dropTag}
        </div>
      )}

      {slide.bag && (
        <div className="cy-hero-float cy-bag-shadow relative z-10">
          <img
            src={slide.bag}
            width={300}
            height={400}
            alt={slide.bagAlt}
            loading="eager"
            className="w-[230px] sm:w-[280px] md:w-[300px] h-auto object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.4)]"
          />
        </div>
      )}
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
                className={`h-[7px] rounded-[2px] transition-all duration-300 ${
                  idx === current ? 'w-9 bg-black' : 'w-4 bg-black/20 hover:bg-black/45'
                }`}
              />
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
