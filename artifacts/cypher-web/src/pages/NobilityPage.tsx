import { useEffect } from 'react';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker, StampTag, CountryFlag } from '@/components/RoasterStamp';
import { SparkleMark, ScallopEdge } from '@/components/PrintAccents';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';
import { CipherWatermark, SunRayBurst } from '@/components/BrandArtwork';
import DecodeText from '@/components/DecodeText';
import { useCart } from '@/context/CartContext';
import { flagFor, flavourColor } from '@/lib/originFlavour';
import { cdnImg, cdnSrcSet } from '@/lib/img';
import { formatDhs } from '@/lib/catalog';
import { NOBILITY_LOTS, AWARDS, NOBILITY_SUMMARY, NobilityLot } from '@/lib/nobility';

function LotCard({ lot }: { lot: NobilityLot }) {
  const { addItem } = useCart();
  const ribbon = AWARDS[lot.award];
  const flag = flagFor(lot.origin);

  const add = () =>
    addItem({
      key: `nobility-${lot.slug}`,
      productId: `nobility-${lot.slug}`,
      name: lot.name,
      image: cdnImg(lot.img, 240),
      unitPrice: lot.price,
      variantLabel: '200g · Whole bean',
      category: 'coffee',
    });

  return (
    <article className="flex flex-col overflow-hidden rounded-[5px] border-2 border-black bg-[#FBF5EA] shadow-[3px_3px_0_rgba(0,0,0,0.3)]">
      {/* competition ribbon */}
      <div
        className="flex items-center justify-between gap-2 border-b-2 border-black px-3 py-1.5 font-stamp text-[9.5px] font-bold uppercase tracking-[0.1em]"
        style={{ backgroundColor: ribbon.bg, color: ribbon.text }}
      >
        <span className="truncate">{ribbon.label}</span>
        <SparkleMark size={11} color={ribbon.text} className="shrink-0 opacity-80" />
      </div>

      {/* box image */}
      <div className="relative flex h-[210px] items-center justify-center overflow-hidden border-b border-black/12 bg-[#F4EBDB] p-4">
        <ProductStage accent={stageAccentFor(lot.slug)} />
        <img
          src={cdnImg(lot.img, 480)}
          srcSet={cdnSrcSet(lot.img, [240, 360, 480])}
          sizes="(max-width: 640px) 90vw, 300px"
          alt={`${lot.name} — ${lot.origin}`}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.18)]"
        />
        <span className="absolute left-3 top-3 z-20">
          <StampTag tone="dark">200g micro-lot</StampTag>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 inline-flex items-center gap-1.5 font-stamp text-[10px] uppercase tracking-[0.07em] text-[#45494B]">
          {flag && <CountryFlag colors={flag} />}
          <span className="truncate">{lot.origin}</span>
        </div>

        <h3 className="font-display text-[21px] uppercase leading-[0.98] text-black">{lot.name}</h3>
        <p className="mt-1.5 text-[11.5px] leading-snug text-[#45494B]">{lot.credential}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {lot.notes.map(n => (
            <StampTag key={n} tone="muted" dotColor={flavourColor(n)}>
              {n}
            </StampTag>
          ))}
        </div>

        <p className="mt-3 font-stamp text-[8.5px] uppercase leading-tight tracking-[0.06em] text-black/50">
          {lot.spec}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div className="leading-none">
            <span className="font-display text-[20px] text-black tabular-nums">{formatDhs(lot.price)}</span>
            <span className="ml-1 font-stamp text-[9px] text-black/45">/ 200g</span>
          </div>
          <StampButton as="button" onClick={add} tone="ink" size="sm" data-testid={`button-add-nobility-${lot.slug}`}>
            Add to cart
          </StampButton>
        </div>
      </div>
    </article>
  );
}

export default function NobilityPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'The Nobility Collection — Award-Winning Coffees | Cypher Urban Roastery';
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4EBDB]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero band — ink, prestige */}
        <section className="relative overflow-hidden bg-[#202223] text-[#FBF5EA]">
          <div aria-hidden="true" className="h-[3px] w-full bg-[#F6B50B]" />
          <SunRayBurst color="#F6B50B" opacity={0.2} anchor={[0.85, 1]} />
          <CipherWatermark color="#FBF5EA" opacity={0.05} size={170} />
          <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <ArabicKicker ar="مجموعة النخبة" en="The Nobility Collection" dark />
                <h1 className="mt-1 flex items-start gap-3 font-display text-[40px] uppercase leading-[0.95] sm:text-[58px] md:text-[68px]">
                  <span>
                    <DecodeText as="span" text="Award-winning" />
                    <br className="hidden sm:block" />{' '}
                    <DecodeText as="span" text="coffees." />
                  </span>
                  <SparkleMark size={24} className="mt-2 hidden text-[#F6B50B] sm:inline-block" />
                </h1>
              </div>
              <p className="max-w-[420px] text-[15px] leading-[1.7] text-white/70 md:text-right">
                Eight competition lots from six origins — Cup of Excellence rankings, Global
                Coffee Awards MENA golds and ACT auction winners, blind-cupped by expert juries
                and roasted in Dubai. Rare micro-lots, 200g bags, while they last.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-2.5">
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
          </div>
          <ScallopEdge fill="#F4EBDB" position="bottom" />
        </section>

        {/* Buyable grid */}
        <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NOBILITY_LOTS.map(lot => (
              <LotCard key={lot.slug} lot={lot} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-5 border-t border-black/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[560px] text-[13px] leading-relaxed text-[#45494B]">
              Every Nobility lot is a traceable micro-lot, ranked or medalled at a global
              competition and roasted to order in Dubai. Quantities are tiny — once a lot sells
              through, it&apos;s gone until the next harvest.
            </p>
            <StampButton href="/#shop-coffee" tone="ink" size="md">
              Browse everyday coffee
            </StampButton>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
