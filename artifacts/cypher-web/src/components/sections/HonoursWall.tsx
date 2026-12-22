import { Link } from 'wouter';
import { ArabicKicker, StampTag, CountryFlag } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { SparkleMark } from '@/components/PrintAccents';
import { CipherWatermark } from '@/components/BrandArtwork';
import { flagFor, flavourColor } from '@/lib/originFlavour';
import { NOBILITY_LOTS, AWARDS, NOBILITY_SUMMARY, NobilityLot } from '@/lib/nobility';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';
import { cdnImg, cdnSrcSet } from '@/lib/img';

/**
 * "The Nobility Collection — Award-Winning Coffees" — the honours wall.
 *
 * Every lot, rank, origin, varietal and price here is real, straight from Cypher's
 * own Award-Winning Coffees collection (see lib/nobility.ts): eight competition lots
 * from six origins — Cup of Excellence rankings, Global Coffee Awards MENA golds, ACT
 * auction winners and a Private Coffee Auction placing. This is the recognition lane
 * (what we've won), and it now links straight to the buyable /nobility collection.
 */

function LotCard({ lot, i }: { lot: NobilityLot; i: number }) {
  const ribbon = AWARDS[lot.award];
  const flag = flagFor(lot.origin);
  return (
    <Link
      href="/nobility"
      aria-label={`${lot.name} — ${lot.credential}, shop the Nobility collection`}
      data-reveal
      data-reveal-delay={`${80 + i * 60}`}
      className="group relative flex flex-col overflow-hidden rounded-[5px] border-2 border-black bg-[#FBF5EA] text-[#202223] shadow-[3px_3px_0_rgba(0,0,0,0.3)] transition-transform duration-200 hover:-translate-y-[3px]"
    >
      {/* competition ribbon */}
      <div
        className="flex items-center justify-between gap-2 border-b-2 border-black px-3 py-1.5 font-stamp text-[9.5px] font-bold uppercase tracking-[0.1em]"
        style={{ backgroundColor: ribbon.bg, color: ribbon.text }}
      >
        <span className="truncate">{ribbon.label}</span>
        <SparkleMark size={11} color={ribbon.text} className="shrink-0 opacity-80" />
      </div>

      {/* the real award-winning bag, framed as an engraved poster */}
      <div className="relative flex h-[172px] items-center justify-center overflow-hidden border-b-2 border-black bg-[#E8DFCE] p-3">
        <ProductStage accent={stageAccentFor(lot.slug)} />
        <img
          src={cdnImg(lot.img, 420)}
          srcSet={cdnSrcSet(lot.img, [240, 360, 480])}
          sizes="(max-width: 640px) 45vw, 300px"
          alt={`${lot.name} — ${lot.credential}`}
          className="relative z-10 h-full w-auto object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)] transition-transform duration-200 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        {/* origin */}
        <div className="mb-1 inline-flex items-center gap-1.5 font-stamp text-[10px] uppercase tracking-[0.07em] text-[#45494B]">
          {flag && <CountryFlag flag={flag} />}
          <span className="truncate">{lot.origin}</span>
        </div>

        {/* name */}
        <h3 className="font-display text-[20px] uppercase leading-[0.98] text-black">{lot.name}</h3>

        {/* credential */}
        <p className="mt-1.5 text-[11.5px] leading-snug text-[#45494B]">{lot.credential}</p>

        {/* tasting notes */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {lot.notes.map(n => (
            <StampTag key={n} tone="muted" dotColor={flavourColor(n)}>
              {n}
            </StampTag>
          ))}
        </div>

        {/* spec + price */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <span className="font-stamp text-[8.5px] uppercase leading-tight tracking-[0.06em] text-black/50">
            {lot.spec}
          </span>
          <span className="shrink-0 font-display text-[15px] leading-none text-[#334FB4]">
            Dhs. {lot.price}
            <span className="ml-0.5 font-stamp text-[8px] text-black/45">/200g</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function HonoursWall() {
  return (
    <section className="relative overflow-hidden bg-[#202223] text-[#FBF5EA]">
      {/* gold hairlines top/bottom */}
      <div aria-hidden="true" className="h-[3px] w-full bg-[#F3C13C]" />

      {/* faint starfield / dust */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#FBF5EA 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <CipherWatermark color="#F3C13C" opacity={0.05} size={160} />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-24">
        {/* header */}
        <div data-reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <ArabicKicker ar="مجموعة النخبة" en="The Nobility Collection" dark />
            <h2 className="mt-1 flex items-start gap-3 font-display text-[36px] uppercase leading-[0.95] sm:text-[52px] md:text-[60px]">
              Award-winning
              <br className="hidden sm:block" /> coffees.
              <SparkleMark size={22} className="mt-2 hidden text-[#F3C13C] sm:inline-block" />
            </h2>
          </div>
          <p className="max-w-[420px] text-[15px] leading-[1.7] text-white/70 md:text-right">
            Eight competition lots from six origins — Cup of Excellence rankings, Global Coffee
            Awards MENA golds and ACT auction winners, blind-cupped by expert juries and roasted
            in Dubai. Rare micro-lots, 200g bags, while they last.
          </p>
        </div>

        {/* award-body summary */}
        <div data-reveal data-reveal-delay="80" className="mb-10 flex flex-wrap gap-2.5">
          {NOBILITY_SUMMARY.map(({ award, count }) => {
            const a = AWARDS[award];
            return (
              <span
                key={award}
                className="inline-flex items-center gap-2 rounded-[4px] border-2 border-white/15 bg-white/[0.04] px-3 py-1.5"
              >
                <span
                  className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-display text-[11px] leading-none"
                  style={{ backgroundColor: a.bg, color: a.text }}
                >
                  {count}
                </span>
                <span className="font-stamp text-[10.5px] uppercase tracking-[0.07em] text-white/85">
                  {a.label}
                </span>
              </span>
            );
          })}
        </div>

        {/* lots grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NOBILITY_LOTS.map((lot, i) => (
            <LotCard key={lot.slug} lot={lot} i={i} />
          ))}
        </div>

        {/* footer ribbon + CTA */}
        <div data-reveal className="mt-14 flex flex-col gap-8 border-t border-white/15 pt-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {[
              { num: '8', label: 'Competition lots' },
              { num: '6', label: 'Origins' },
              { num: '4', label: 'Competitions' },
              { num: 'Dubai', label: 'Roasted in-house' },
            ].map(f => (
              <div key={f.label}>
                <div className="font-display text-[30px] leading-none text-[#F3C13C] sm:text-[34px]">
                  {f.num}
                </div>
                <div className="mt-1.5 font-stamp text-[10px] uppercase tracking-[0.08em] text-white/55">
                  {f.label}
                </div>
              </div>
            ))}
          </div>
          <StampButton href="/nobility" tone="gold" size="md">
            Shop the Nobility collection
          </StampButton>
        </div>
      </div>

      <div aria-hidden="true" className="h-[3px] w-full bg-[#F3C13C]" />
    </section>
  );
}
