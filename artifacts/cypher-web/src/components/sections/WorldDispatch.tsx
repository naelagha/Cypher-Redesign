import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';

/**
 * "From Dubai to the world" — the global-footprint beat.
 *
 * Cypher doesn't just roast in Dubai; it travels. Straight from their own channels:
 * Café Show Seoul, the Baghdad Coffee & Tea Festival, Indonesia Cup of Excellence
 * auction lots, direct-trade origins, clients across the GCC and Europe. The organising
 * visual is the brand's own language — the postmark/cancellation stamp — arranged like
 * pages of a well-travelled passport, inside an airmail border.
 */

type Postmark = {
  city: string;
  country: string;
  flag: string;
  note: string;
  ring: string; // circular cancellation text
  accent: string;
  rotate: string;
  home?: boolean;
};

const STAMPS: Postmark[] = [
  {
    city: 'Dubai',
    country: 'UAE',
    flag: '🇦🇪',
    note: 'The roastery · Al Quoz',
    ring: 'CYPHER URBAN ROASTERY · DUBAI · AL QUOZ · EST · ',
    accent: '#00B18F',
    rotate: '-5deg',
    home: true,
  },
  {
    city: 'Seoul',
    country: 'Korea',
    flag: '🇰🇷',
    note: 'Café Show · public cupping',
    ring: 'SEOUL CAFÉ SHOW · PUBLIC CUPPING · KOREA · ✈ · ',
    accent: '#3B2140',
    rotate: '4deg',
  },
  {
    city: 'Baghdad',
    country: 'Iraq',
    flag: '🇮🇶',
    note: 'Coffee & Tea Festival',
    ring: 'BAGHDAD COFFEE & TEA FESTIVAL · IRAQ · ★ · ',
    accent: '#E23A2E',
    rotate: '-3deg',
  },
  {
    city: 'Jakarta',
    country: 'Indonesia',
    flag: '🇮🇩',
    note: 'Cup of Excellence · auction',
    ring: 'INDONESIA CUP OF EXCELLENCE · AUCTION LOTS · ',
    accent: '#9A5FC0',
    rotate: '6deg',
  },
  {
    city: 'The Gulf',
    country: 'GCC',
    flag: '🌙',
    note: 'Wholesale across the region',
    ring: 'DIRECT TRADE · WHOLESALE ACROSS THE GCC · ',
    accent: '#F3C13C',
    rotate: '-4deg',
  },
  {
    city: 'Worldwide',
    country: 'Shipped',
    flag: '✈︎',
    note: 'Origin-direct, poured globally',
    ring: 'SHIPS WORLDWIDE · ORIGIN DIRECT · GLOBAL · ',
    accent: '#202223',
    rotate: '3deg',
  },
];

const FACTS = [
  { num: '24,700+', label: 'in the cypher' },
  { num: 'Direct', label: 'trade, origin-direct' },
  { num: '3 shows', label: 'Seoul · Baghdad · Jakarta' },
  { num: 'Worldwide', label: 'shipped to your door' },
];

/** A single canceled city postmark. */
function CityPostmark({ s, i }: { s: Postmark; i: number }) {
  const pathId = `dispatch-ring-${i}`;
  return (
    <div className="flex flex-col items-center gap-3" style={{ transform: `rotate(${s.rotate})` }}>
      <div
        className={`relative flex h-[132px] w-[132px] items-center justify-center rounded-full bg-[#FBF5EA] sm:h-[150px] sm:w-[150px] ${
          s.home ? 'border-[3px]' : 'border-2'
        } border-black shadow-[3px_3px_0_rgba(0,0,0,0.18)]`}
      >
        {/* dashed inner print ring */}
        <div className="pointer-events-none absolute inset-[6px] rounded-full border border-dashed border-black/30" />
        {/* rotating cancellation text */}
        <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <path id={pathId} d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" />
          </defs>
          <text
            fill="#202223"
            fontSize="6.6"
            fontWeight="600"
            fontFamily="'IBM Plex Mono', monospace"
            letterSpacing="1.1"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {s.ring}
            </textPath>
          </text>
        </svg>
        {/* core */}
        <div className="z-10 flex flex-col items-center leading-none">
          <span className="text-[20px]" aria-hidden="true">{s.flag}</span>
          <span className="mt-1 font-display text-[17px] uppercase tracking-tight text-black sm:text-[19px]">
            {s.city}
          </span>
          <span className="mt-0.5 font-stamp text-[8.5px] uppercase tracking-[0.14em]" style={{ color: s.accent }}>
            {s.country}
          </span>
        </div>
        {/* cancellation wave lines */}
        <svg
          viewBox="0 0 150 150"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          aria-hidden="true"
        >
          <g stroke="#202223" strokeWidth="1.1" fill="none" strokeLinecap="round">
            <path d="M8 118 q 20 -6 40 0 t 40 0 t 40 0" />
            <path d="M8 126 q 20 -6 40 0 t 40 0 t 40 0" />
            <path d="M8 134 q 20 -6 40 0 t 40 0 t 40 0" />
          </g>
        </svg>
        {s.home && (
          <span className="absolute -right-2 -top-2 z-20 rotate-[8deg] border-2 border-black bg-[#E23A2E] px-1.5 py-0.5 font-stamp text-[7.5px] font-bold uppercase tracking-[0.1em] text-[#FBF5EA]">
            Home
          </span>
        )}
      </div>
      <span className="max-w-[150px] text-center font-stamp text-[10px] uppercase tracking-[0.05em] text-black/55">
        {s.note}
      </span>
    </div>
  );
}

/** Red/blue airmail chevron border strip. */
function AirmailStrip() {
  return (
    <div
      aria-hidden="true"
      className="h-[9px] w-full"
      style={{
        backgroundImage:
          'repeating-linear-gradient(-45deg, #E23A2E 0 14px, transparent 14px 28px, #334FB4 28px 42px, transparent 42px 56px)',
        backgroundColor: '#FBF5EA',
      }}
    />
  );
}

export default function WorldDispatch() {
  return (
    <section className="relative overflow-hidden bg-[#F4EBDB]">
      <AirmailStrip />

      {/* faint halftone wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'radial-gradient(#00000022 1px, transparent 1px)',
          backgroundSize: '15px 15px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-24">
        {/* header */}
        <div data-reveal className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <ArabicKicker ar="من دبي إلى العالم" en="From Dubai to the world" />
            <h2 className="mt-1 font-display text-[36px] uppercase leading-[0.96] text-[#202223] sm:text-[52px] md:text-[64px]">
              Roasted in Dubai.<br />Poured worldwide.
            </h2>
          </div>
          <p className="max-w-[400px] text-[15px] leading-[1.7] text-black/70 md:text-right">
            We&apos;re a coffee company first — half of what we do is trading green coffee,
            origin-direct. So we travel: cupping in Seoul, exhibiting in Baghdad, bidding
            Cup of Excellence lots, and shipping the roastery to doorsteps worldwide.
          </p>
        </div>

        {/* passport page of postmarks */}
        <div data-reveal data-reveal-delay="90" className="relative rounded-[6px] border-2 border-black/15 bg-[#FBF5EA]/60 p-7 sm:p-10">
          {/* dotted flight paths */}
          <svg
            viewBox="0 0 1000 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            aria-hidden="true"
          >
            <g stroke="#202223" strokeWidth="1.3" fill="none" strokeDasharray="2 7" strokeLinecap="round" opacity="0.28">
              <path d="M150 90 Q 340 10 520 90" />
              <path d="M520 90 Q 700 20 860 95" />
              <path d="M180 210 Q 420 290 560 210" />
              <path d="M560 210 Q 740 285 850 205" />
            </g>
          </svg>

          <div className="relative grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:gap-y-12">
            {STAMPS.map((s, i) => (
              <div key={s.city} data-reveal data-reveal-delay={`${120 + i * 80}`} className="flex justify-center">
                <CityPostmark s={s} i={i} />
              </div>
            ))}
          </div>
        </div>

        {/* stats ribbon + CTA */}
        <div data-reveal className="mt-12 flex flex-col gap-8 border-t-2 border-black/15 pt-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {FACTS.map(f => (
              <div key={f.label}>
                <div className="font-display text-[30px] leading-none text-[#0A8A6F] sm:text-[34px]">
                  {f.num}
                </div>
                <div className="mt-1.5 font-stamp text-[10px] uppercase tracking-[0.08em] text-black/60">
                  {f.label}
                </div>
              </div>
            ))}
          </div>
          <StampButton href="/#shop-coffee" tone="ink" size="md">
            Taste what we brought back
          </StampButton>
        </div>
      </div>

      <AirmailStrip />
    </section>
  );
}
