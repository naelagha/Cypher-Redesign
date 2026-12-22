import { useState } from 'react';
import { Link } from 'wouter';
import { ArabicKicker } from '@/components/RoasterStamp';
import DecodeText from '@/components/DecodeText';
import { CipherWatermark } from '@/components/BrandArtwork';
import { GraffitiWall, TapeStrip } from '@/components/StreetPoster';
import { COFFEE_PRODUCTS } from '@/lib/catalog';
import { flagFor } from '@/lib/originFlavour';
import { CountryFlag } from '@/components/RoasterStamp';

/** Real catalogue lines, shown "encrypted" until you decode them. */
const CIPHERS = COFFEE_PRODUCTS.slice(0, 8).map(c => ({
  name: c.name.toUpperCase(),
  origin: c.origin.replace(/^Single Origin · /i, '').split('·')[0].trim(),
  note: c.notes.slice(0, 2).join(' / ').toUpperCase(),
}));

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
    accent: '#F3C13C',
    arabic: 'صِفر',
  },
  {
    key: 'freestyle',
    no: '03',
    kicker: 'The circle',
    title: 'An urban cypher.',
    body: 'In hip-hop a cypher is a circle where ideas flow unscripted. That is how an urban roastery works too — craft and culture, traded in the open.',
    accent: '#D83A2C',
  },
];

export default function CypherCode() {
  const [idx, setIdx] = useState(0);
  const cur = CIPHERS[idx];
  const flag = flagFor(cur.origin);
  const line = `${cur.name} · ${cur.origin} · ${cur.note}`;

  return (
    <section id="the-code" className="relative overflow-hidden bg-[#1a1714] px-6 py-20 md:px-12 md:py-24 text-[#F4EBDB] scroll-mt-20">
      {/* street shutter + faint CYPHER tag — the urban/hip-hop register */}
      <GraffitiWall className="pointer-events-none absolute inset-0" />
      {/* faint cipher strip — monospaced glyphs, like a background code */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none font-stamp text-[11px] leading-[2.2] tracking-[0.3em] text-white/[0.04]"
        style={{ wordBreak: 'break-all' }}
      >
        {'01000011 01011001 01010000 01001000 01000101 01010010 · صفر · DECODE · '.repeat(60)}
      </div>
      <CipherWatermark color="#00B18F" opacity={0.06} size={165} />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div data-reveal className="mb-12 grid items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <ArabicKicker ar="ما وراء الاسم" en="What the name means" dark />
            <h2 className="mt-1 font-display text-[36px] uppercase leading-[0.98] sm:text-[52px] md:text-[62px]">
              <DecodeText as="span" text="One name." trigger="view" className="block" />
              <DecodeText as="span" text="Three codes." trigger="view" duration={1100} className="block" />
            </h2>
            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.7] text-white/70">
              Cypher isn&apos;t a word we picked to sound good. It carries three meanings — and every
              one of them describes a roastery.
            </p>
          </div>
          {/* the brand's own 'decode' artwork, pinned up as evidence */}
          <div className="relative flex justify-center md:col-span-5 md:justify-end">
            <div className="relative">
              <TapeStrip className="absolute -left-1 top-[-10px] z-20" w={92} rotate={-15} />
              <TapeStrip className="absolute -right-1 top-[-6px] z-20" w={84} rotate={12} />
              <img
                src="/art/code-poster.jpg"
                alt="Cypher 'The Code' artwork — the name decoded as a brew program"
                loading="lazy"
                className="max-h-[380px] w-auto max-w-full rounded-[3px] border-2 border-black object-contain shadow-[8px_10px_0_rgba(0,0,0,0.45)] [transform:rotate(-1.3deg)]"
              />
            </div>
          </div>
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

        {/* ── Interactive: every cup is encrypted. Decode one. ─────────── */}
        <div
          data-reveal
          className="mt-8 overflow-hidden rounded-[5px] border-2 border-white/15 bg-black/30"
        >
          <div className="flex items-center gap-2 border-b border-white/12 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E23A2E]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F3C13C]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00B18F]" aria-hidden="true" />
            <span className="ml-2 font-stamp text-[10px] uppercase tracking-[0.14em] text-white/45">
              cypher · decode
            </span>
          </div>

          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="min-w-0">
              <span className="font-stamp text-[10.5px] uppercase tracking-[0.1em] text-[#00B18F]">
                Every cup is encrypted
              </span>
              <div className="mt-2 flex items-center gap-2.5">
                {flag && <CountryFlag flag={flag} className="h-[15px] w-[22px]" />}
                <DecodeText
                  key={idx}
                  as="span"
                  trigger="change"
                  text={line}
                  duration={850}
                  className="block truncate font-stamp text-[15px] font-semibold uppercase tracking-[0.04em] text-[#F4EBDB] sm:text-[18px]"
                />
                <span className="inline-block h-[18px] w-[9px] shrink-0 animate-pulse bg-[#F3C13C]" aria-hidden="true" />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIdx(i => (i + 1) % CIPHERS.length)}
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-[3px] border-2 border-[#F3C13C] bg-transparent px-5 py-2.5 font-stamp text-[12px] font-semibold uppercase tracking-[0.06em] text-[#F3C13C] transition-colors hover:bg-[#F3C13C] hover:text-black"
              data-testid="button-decode-cup"
            >
              Decode another cup
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-stamp text-[11px] uppercase tracking-[0.08em] text-white/60">
            Specialty coffee · Dubai · since 2017
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 font-stamp text-[12px] uppercase tracking-[0.06em] text-[#F3C13C] underline underline-offset-4 decoration-2 hover:text-white"
          >
            Decode your cup · take the quiz
          </Link>
        </div>
      </div>
    </section>
  );
}
