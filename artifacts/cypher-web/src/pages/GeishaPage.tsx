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
import { formatDhs } from '@/lib/catalog';
import { GEISHA_LOTS, GEISHA_INTRO, GeishaLot } from '@/lib/geisha';

function GeishaCard({ lot }: { lot: GeishaLot }) {
  const { addItem } = useCart();
  const flag = flagFor(lot.origin);

  const add = () =>
    addItem({
      key: `geisha-${lot.slug}`,
      productId: `geisha-${lot.slug}`,
      name: lot.name,
      image: lot.img,
      unitPrice: lot.price,
      variantLabel: '100g · Whole bean',
      category: 'coffee',
    });

  return (
    <article className="flex flex-col overflow-hidden rounded-[5px] border-2 border-black bg-[#FBF5EA] shadow-[3px_3px_0_rgba(0,0,0,0.3)]">
      {/* reserve ribbon */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-black bg-[#0E3B2E] px-3 py-1.5 font-stamp text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#E7D8A8]">
        <span className="truncate">Panama Geisha · Reserve</span>
        <SparkleMark size={11} color="#E7D8A8" className="shrink-0 opacity-80" />
      </div>

      {/* box image */}
      <div className="relative flex h-[230px] items-center justify-center overflow-hidden border-b border-black/12 bg-[#EFE6D4] p-5">
        <ProductStage accent={stageAccentFor(lot.slug)} />
        <img
          src={lot.img}
          width={300}
          height={300}
          alt={`${lot.name} — ${lot.origin}`}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.22)]"
        />
        <span className="absolute left-3 top-3 z-20">
          <StampTag tone="dark">100g micro-lot</StampTag>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 inline-flex items-center gap-1.5 font-stamp text-[10px] uppercase tracking-[0.07em] text-[#45494B]">
          {flag && <CountryFlag colors={flag} />}
          <span className="truncate">{lot.origin}</span>
        </div>

        <h3 className="font-display text-[22px] uppercase leading-[0.98] text-black">{lot.name}</h3>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {lot.notes.map(n => (
            <StampTag key={n} tone="muted" dotColor={flavourColor(n)}>
              {n}
            </StampTag>
          ))}
        </div>

        <p className="mt-3 text-[12px] leading-[1.6] text-[#45494B]">{lot.blurb}</p>

        <p className="mt-3 font-stamp text-[8.5px] uppercase leading-tight tracking-[0.06em] text-black/50">
          {lot.region} · {lot.altitude} · {lot.varietal} · {lot.process}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div className="leading-none">
            <span className="font-display text-[20px] text-black tabular-nums">{formatDhs(lot.price)}</span>
            <span className="ml-1 font-stamp text-[9px] text-black/45">/ 100g</span>
          </div>
          <StampButton as="button" onClick={add} tone="ink" size="sm" data-testid={`button-add-geisha-${lot.slug}`}>
            Add to cart
          </StampButton>
        </div>
      </div>
    </article>
  );
}

export default function GeishaPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Panama Geisha Reserve — Rare Micro-lots | Cypher Urban Roastery';
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4EBDB]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero band — deep botanical green */}
        <section className="relative overflow-hidden bg-[#0E3B2E] text-[#FBF5EA]">
          <div aria-hidden="true" className="h-[3px] w-full bg-[#E7D8A8]" />
          <SunRayBurst color="#E7D8A8" opacity={0.16} anchor={[0.8, 1]} />
          <CipherWatermark color="#E7D8A8" opacity={0.06} size={170} />
          <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <ArabicKicker ar="قيشا بنما" en="Panama Geisha · Reserve" dark />
                <h1 className="mt-1 flex items-start gap-3 font-display text-[40px] uppercase leading-[0.95] sm:text-[58px] md:text-[68px]">
                  <span>
                    <DecodeText as="span" text="The Geisha" />
                    <br className="hidden sm:block" />{' '}
                    <DecodeText as="span" text="reserve." />
                  </span>
                  <SparkleMark size={24} className="mt-2 hidden text-[#E7D8A8] sm:inline-block" />
                </h1>
              </div>
              <p className="max-w-[440px] text-[15px] leading-[1.7] text-white/70 md:text-right">
                {GEISHA_INTRO}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-2.5 font-stamp text-[10.5px] uppercase tracking-[0.07em] text-white/85">
              {['Single-estate Panama', 'Geisha varietal', 'Light roast, filter', '100g micro-lots'].map(t => (
                <span key={t} className="inline-flex items-center rounded-[4px] border-2 border-white/15 bg-white/[0.04] px-3 py-1.5">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <ScallopEdge fill="#F4EBDB" position="bottom" />
        </section>

        {/* Buyable grid */}
        <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GEISHA_LOTS.map(lot => (
              <GeishaCard key={lot.slug} lot={lot} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-5 border-t border-black/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[560px] text-[13px] leading-relaxed text-[#45494B]">
              Geisha lots are tiny by nature — a single estate, a single harvest, roasted light to
              order in Dubai. Brew as filter (V60 or pour-over) to read the florals; once a box sells
              through it&apos;s gone until next season.
            </p>
            <div className="flex flex-wrap gap-3">
              <StampButton href="/nobility" tone="ink" size="md">
                The Nobility collection
              </StampButton>
              <StampButton href="/#shop-coffee" tone="cream" size="md">
                Browse everyday coffee
              </StampButton>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
