import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { CyBlobField, TapeStrip, GraffitiWall } from '@/components/StreetPoster';

/**
 * "Fresh off the roaster" — the drop-culture beat, as a STREET FLY-POSTER.
 *
 * Cypher runs on releases, and its event posters live on the street: bold type
 * nested in liquid-blob colour fields, taped up on a shutter/graffiti wall. This
 * is one of the deliberate "loud" moments — the urban/hip-hop half of the name —
 * set against the refined craft sections. Place-neutral: the energy, not a city.
 * (Release names are Cypher's real catalogue; tasting notes are representative.)
 */

const TICKER = [
  'FLYING PUMAS', 'CARNIVAL', 'SOLANA', 'ECLIPSE', 'RUBY', 'MAGNOLIA',
  'BONGO', 'WIRED', 'SLINGSHOT', 'KAMUNYAKA', 'EL GRANDE', 'THAGEINI',
];

type Drop = {
  name: string;
  origin: string;
  process: string;
  note: string;
  tag: string;
  accent: string;
};

const DROPS: Drop[] = [
  { name: 'Flying Pumas', origin: 'Panama', process: 'Washed', note: 'Floral, tea-like, bergamot lift', tag: 'Just dropped', accent: '#9A5FC0' },
  { name: 'Carnival', origin: 'Uganda', process: 'Natural', note: 'Ripe berry, cocoa, bright finish', tag: 'This week', accent: '#00B18F' },
  { name: 'Solana', origin: 'Kenya', process: 'Washed', note: 'Blackcurrant, citrus, juicy body', tag: 'New lot', accent: '#F3C13C' },
  { name: 'Eclipse', origin: 'Tanzania', process: 'Natural', note: 'Dark fruit, molasses, full', tag: 'Limited', accent: '#D94C9A' },
];

export default function DropBoard() {
  return (
    <section className="relative overflow-hidden bg-[#1a1714] py-20 md:py-24 text-[#F4EBDB]">
      {/* shutter + faint graffiti-tag wall */}
      <GraffitiWall className="pointer-events-none absolute inset-0" />

      {/* release-board ticker */}
      <div className="relative mb-12 overflow-hidden border-y-2 border-[#F4EBDB]/20 py-3">
        <div className="flex w-max" style={{ animation: 'marquee 34s linear infinite' }}>
          {[0, 1].map(dup => (
            <div key={dup} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={dup === 1}>
              {TICKER.map(n => (
                <span key={n} className="flex items-center gap-6 font-display text-[18px] uppercase tracking-tight text-[#F4EBDB]/85">
                  {n}
                  <span className="text-[#F3C13C]">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-12">
        {/* the taped-up fly-poster header */}
        <div data-reveal className="relative mb-14 md:mb-16">
          <TapeStrip className="absolute -left-2 -top-5 z-20 md:-left-4" w={92} rotate={-19} />
          <TapeStrip className="absolute -right-3 -top-4 z-20" w={84} rotate={13} />
          <TapeStrip className="absolute -bottom-4 left-1/3 z-20 hidden md:block" w={80} rotate={6} />
          <div className="relative overflow-hidden rounded-[6px] border-[3px] border-black shadow-[7px_7px_0_rgba(0,0,0,0.85)] [transform:rotate(-0.7deg)]">
            <CyBlobField className="absolute inset-0 h-full w-full" />
            <div className="relative px-6 py-10 md:px-14 md:py-14">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-[640px]">
                  <ArabicKicker ar="إصدارات جديدة" en="Fresh this month" dark />
                  <h2
                    className="mt-2 font-display text-[40px] uppercase leading-[0.9] text-[#F4EBDB] sm:text-[58px] md:text-[70px]"
                    style={{ textShadow: '3px 3px 0 rgba(20,18,16,0.9)' }}
                  >
                    Fresh off<br />the roaster.
                  </h2>
                </div>
                <p
                  className="max-w-[360px] rounded-[3px] bg-[#141210]/55 p-3 text-[14px] leading-[1.65] text-[#F4EBDB] backdrop-blur-[1px] md:text-right"
                >
                  A new coffee on the shelves most weeks — monthly drops, nano-lots, auction wins and a
                  December advent calendar. Blink and you&apos;ll miss a cup.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DROPS.map((d, i) => (
            <article
              key={d.name}
              data-reveal
              data-reveal-delay={`${i * 90}`}
              className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[4px] border-2 border-black bg-[#FBF5EA] p-5 text-black shadow-[4px_4px_0_rgba(0,0,0,0.9)] transition-transform hover:-translate-y-[2px]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[6px]"
                style={{ backgroundColor: d.accent }}
              />
              <div className="mt-2 flex items-start justify-between">
                <span
                  className="rotate-[-3deg] border-2 border-black px-2 py-0.5 font-stamp text-[8.5px] font-bold uppercase tracking-[0.1em]"
                  style={{ backgroundColor: d.accent, color: d.accent === '#F3C13C' || d.accent === '#00B18F' ? '#000' : '#FBF5EA' }}
                >
                  {d.tag}
                </span>
                {/* release seal — a struck coffee bean in the drop's accent */}
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2"
                  style={{ borderColor: d.accent }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 16 16" className="h-[17px] w-[17px]" fill="none">
                    <ellipse cx="8" cy="8" rx="4.1" ry="5.6" stroke={d.accent} strokeWidth="1.3" transform="rotate(20 8 8)" />
                    <path d="M8.9 2.9C7 5 9 11 7.1 13.1" stroke={d.accent} strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
              <div>
                <h3 className="font-display text-[26px] uppercase leading-[0.98]">{d.name}</h3>
                <p className="mt-1 font-stamp text-[10px] uppercase tracking-[0.1em] text-black/55">
                  {d.origin} · {d.process}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.5] text-black/75">{d.note}</p>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-11 flex flex-col items-start gap-5 border-t border-[#F4EBDB]/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-stamp text-[11px] uppercase tracking-[0.08em] text-[#F4EBDB]/70">
            Roasted to order · shipped the week it&apos;s roasted
          </p>
          <StampButton href="/#shop-coffee" tone="cream" size="md">
            See the full release board
          </StampButton>
        </div>
      </div>
    </section>
  );
}
