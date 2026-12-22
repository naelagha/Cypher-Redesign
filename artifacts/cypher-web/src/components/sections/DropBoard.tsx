import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { CyBlossom, CySparkle } from '@/components/icons/cypher';

/**
 * "Fresh off the roaster" — the drop-culture beat.
 *
 * Cypher runs on releases: a new coffee on the shelves most weeks, monthly drops,
 * a December advent calendar, Panama Geishas and Cup-of-Excellence lots. This beat
 * channels that cadence — a release-board ticker of real roster names plus the
 * latest featured lots — and injects the brand's urban/street energy on a bold
 * cobalt field. (Release names are Cypher's real catalogue; tasting notes here are
 * representative placeholders to swap for live copy.)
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
    <section className="relative overflow-hidden bg-[#334FB4] py-20 md:py-24 text-[#F4EBDB]">
      {/* faint registration grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{ backgroundImage: 'radial-gradient(#FBF5EA 1px, transparent 1px)', backgroundSize: '18px 18px' }}
      />

      {/* tiled type-as-graphic watermark — Cypher's real slogan, their IG signature
          move (bold type repeated as the graphic itself). Kept very faint behind. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <div className="absolute -left-10 top-0 flex flex-col gap-0 opacity-[0.05]" style={{ transform: 'rotate(-5deg)' }}>
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="whitespace-nowrap font-display uppercase leading-[0.86] text-[#FBF5EA]"
              style={{ fontSize: 'clamp(40px, 9vw, 110px)', marginLeft: i % 2 ? '-6vw' : 0 }}
            >
              SIP · REFLECT · CONNECT · SIP · REFLECT · CONNECT ·
            </div>
          ))}
        </div>
      </div>

      {/* blossom + sparkle scatter — their event/drop decorative motif */}
      <CyBlossom size={56} color="#D94C9A" center="#F3C13C" className="pointer-events-none absolute left-[3%] top-[20%] hidden rotate-[-12deg] opacity-80 md:block" />
      <CyBlossom size={40} color="#F3C13C" center="#00B18F" className="pointer-events-none absolute right-[5%] top-[12%] hidden rotate-[14deg] opacity-80 md:block" />
      <CySparkle size={30} color="#F3C13C" className="pointer-events-none absolute right-[12%] bottom-[16%] hidden opacity-90 md:block" />
      <CySparkle size={20} color="#FBF5EA" className="pointer-events-none absolute left-[8%] bottom-[22%] hidden opacity-70 md:block" />

      {/* release-board ticker */}
      <div className="relative mb-12 overflow-hidden border-y-2 border-[#FBF5EA]/25 py-3">
        <div className="flex w-max" style={{ animation: 'marquee 34s linear infinite' }}>
          {[0, 1].map(dup => (
            <div key={dup} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={dup === 1}>
              {TICKER.map(n => (
                <span key={n} className="flex items-center gap-6 font-display text-[18px] uppercase tracking-tight text-[#FBF5EA]/90">
                  {n}
                  <span className="text-[#F3C13C]">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-12">
        <div data-reveal className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <ArabicKicker ar="إصدارات جديدة" en="Fresh this month" dark />
            <h2 className="mt-1 font-display text-[36px] uppercase leading-[0.96] sm:text-[52px] md:text-[62px]">
              Fresh off<br />the roaster.
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-[1.7] text-[#FBF5EA]/75 md:text-right">
            A new coffee on the shelves most weeks — monthly drops, nano-lots, auction wins and a
            December advent calendar. Blink and you&apos;ll miss a cup.
          </p>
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
                <span className="h-7 w-7 rounded-full border-2" style={{ borderColor: d.accent }} aria-hidden="true" />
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

        <div data-reveal className="mt-11 flex flex-col items-start gap-5 border-t border-[#FBF5EA]/25 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-stamp text-[11px] uppercase tracking-[0.08em] text-[#FBF5EA]/70">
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
