import { Link } from 'wouter';
import { ArabicKicker } from '@/components/RoasterStamp';

/**
 * "The name is a code" — the brand's own origin story, straight from founder
 * Mohamad Merhi: Cypher carries three meanings, all describing a roastery.
 *   1. Decode / cipher — coffee as something to decrypt (terroir → ferment → roast)
 *   2. Sifr / صفر — Arabic for zero, the number the region gave the world
 *   3. Hip-hop cypher — a freestyle circle where ideas flow; an urban roastery
 */

const MEANINGS = [
  {
    key: 'decode',
    no: '01',
    kicker: 'The cipher',
    title: 'A cup is a code.',
    body: 'Terroir, fermentation, roast — every coffee is encrypted. We spend our days decoding it, one cup at a time, until the origin reads clearly.',
    accent: '#00B18F',
  },
  {
    key: 'sifr',
    no: '02',
    kicker: 'The zero',
    title: 'Cypher is ṣifr.',
    body: 'Sifr — صفر — is Arabic for zero: the number our part of the world gave to mathematics, and to everyone after. We start from zero and build the cup up.',
    accent: '#F6B50B',
    arabic: 'صِفر',
  },
  {
    key: 'freestyle',
    no: '03',
    kicker: 'The circle',
    title: 'An urban cypher.',
    body: 'In hip-hop a cypher is a circle where ideas flow unscripted. That is how an urban roastery works too — craft and culture, traded in the open.',
    accent: '#334FB4',
  },
];

export default function CypherCode() {
  return (
    <section className="relative overflow-hidden bg-[#202223] px-6 py-20 md:px-12 md:py-24 text-[#F4EBDB]">
      {/* faint cipher strip — monospaced glyphs, like a background code */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none font-stamp text-[11px] leading-[2.2] tracking-[0.3em] text-white/[0.04]"
        style={{ wordBreak: 'break-all' }}
      >
        {'01000011 01011001 01010000 01001000 01000101 01010010 · صفر · DECODE · '.repeat(60)}
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div data-reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <ArabicKicker ar="ما وراء الاسم" en="What the name means" dark />
            <h2 className="mt-1 font-display text-[36px] uppercase leading-[0.98] sm:text-[52px] md:text-[62px]">
              One name.<br />Three codes.
            </h2>
          </div>
          <p className="max-w-[360px] text-[15px] leading-[1.7] text-white/70 md:text-right">
            Cypher isn&apos;t a word we picked to sound good. It carries three meanings — and every
            one of them describes a roastery.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {MEANINGS.map((m, i) => (
            <article
              key={m.key}
              data-reveal
              data-reveal-delay={`${i * 110}`}
              className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[4px] border-2 border-white/15 bg-white/[0.03] p-6 transition-colors hover:border-white/40"
            >
              <div className="flex items-start justify-between">
                <span
                  className="font-display text-[34px] leading-none"
                  style={{ color: m.accent }}
                >
                  {m.no}
                </span>
                {m.arabic ? (
                  <span className="font-arabic text-[40px] font-bold leading-none" style={{ color: m.accent }} lang="ar" dir="rtl">
                    {m.arabic}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-9 w-9 rounded-full border-2"
                    style={{ borderColor: m.accent }}
                  />
                )}
              </div>
              <div>
                <span className="font-stamp text-[10.5px] uppercase tracking-[0.1em]" style={{ color: m.accent }}>
                  {m.kicker}
                </span>
                <h3 className="mt-1.5 font-display text-[24px] uppercase leading-[1.02]">
                  {m.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-white/75">
                  {m.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-start gap-4 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-stamp text-[11px] uppercase tracking-[0.08em] text-white/60">
            Specialty coffee · Dubai · since 2017
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 font-stamp text-[12px] uppercase tracking-[0.06em] text-[#F6B50B] underline underline-offset-4 decoration-2 hover:text-white"
          >
            Decode your cup → take the quiz
          </Link>
        </div>
      </div>
    </section>
  );
}
