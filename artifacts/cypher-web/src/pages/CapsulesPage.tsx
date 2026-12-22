import { useEffect, useState } from 'react';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker, StampTag } from '@/components/RoasterStamp';
import { ScallopEdge } from '@/components/PrintAccents';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';
import { CipherWatermark, SunRayBurst } from '@/components/BrandArtwork';
import DecodeText from '@/components/DecodeText';
import { useCart } from '@/context/CartContext';
import { flavourColor } from '@/lib/originFlavour';
import { formatDhs } from '@/lib/catalog';
import { CAPSULES, CAPSULE_TIERS, Capsule } from '@/lib/capsules';

function CapsuleCard({ c }: { c: Capsule }) {
  const { addItem } = useCart();
  const add = () =>
    addItem({
      key: `capsule-${c.slug}`,
      productId: `capsule-${c.slug}`,
      name: `${c.name} Capsules`,
      image: c.img,
      unitPrice: c.price,
      variantLabel: 'Sleeve of 10 · Nespresso® compatible',
      category: 'capsules',
    });
  return (
    <article className="flex flex-col overflow-hidden rounded-[5px] border-2 border-black bg-[#FBF5EA] shadow-[3px_3px_0_rgba(0,0,0,0.25)]">
      <div className="relative flex h-[170px] items-center justify-center overflow-hidden border-b border-black/12 bg-[#F4EBDB] p-4">
        <ProductStage accent={stageAccentFor(c.slug)} />
        <img src={c.img} alt={`${c.name} capsules`} loading="lazy" className="relative z-10 h-full w-full object-contain" />
        {c.tier !== 'classic' && (
          <span className="absolute left-2.5 top-2.5 z-20">
            <StampTag tone={c.tier === 'decaf' ? 'muted' : 'purple'}>
              {c.tier === 'decaf' ? 'Decaf' : 'Adventurous'}
            </StampTag>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="font-display text-[17px] uppercase leading-[1.0] text-black">{c.name}</h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {c.notes.map(n => (
            <StampTag key={n} tone="muted" dotColor={flavourColor(n)}>
              {n}
            </StampTag>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
          <div className="leading-none">
            <span className="font-display text-[16px] text-black tabular-nums">{formatDhs(c.price)}</span>
            <span className="ml-1 font-stamp text-[9px] text-black/45">/ 10</span>
          </div>
          <StampButton as="button" onClick={add} tone="ink" size="sm">
            Add
          </StampButton>
        </div>
      </div>
    </article>
  );
}

export default function CapsulesPage() {
  const [tab, setTab] = useState<string>('all');
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Espresso Capsules — Nespresso® Compatible | Cypher Urban Roastery';
  }, []);

  const shown = tab === 'all' ? CAPSULES : CAPSULES.filter(c => c.tier === tab);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4EBDB]">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#3B2140] text-[#FBF5EA]">
          <div aria-hidden="true" className="h-[3px] w-full bg-[#F3C13C]" />
          <SunRayBurst color="#F3C13C" opacity={0.2} anchor={[0.18, 1]} />
          <CipherWatermark color="#FBF5EA" opacity={0.055} size={170} />
          <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <ArabicKicker ar="كبسولات" en="Espresso Capsules" onColorBlock />
                <h1 className="mt-1 font-display text-[40px] uppercase leading-[0.95] sm:text-[58px] md:text-[68px]">
                  <DecodeText as="span" text="Specialty," />
                  <br className="hidden sm:block" />{' '}
                  <DecodeText as="span" text="capped." />
                </h1>
              </div>
              <p className="max-w-[440px] text-[15px] leading-[1.7] text-white/75 md:text-right">
                {CAPSULES.length} freshly ground specialty espressos sealed in recyclable
                Nespresso®-compatible capsules — from everyday classics to rare Geisha lots.
              </p>
            </div>
          </div>
          <ScallopEdge fill="#F4EBDB" position="bottom" />
        </section>

        <section className="mx-auto max-w-[1400px] px-6 py-14 md:px-12 md:py-16">
          {/* filter */}
          <div className="mb-7 flex flex-wrap gap-x-6 gap-y-2 border-b border-black/15 pb-3">
            {CAPSULE_TIERS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`font-stamp text-[12px] uppercase tracking-[0.06em] transition-colors ${
                  tab === t.id ? 'text-black underline underline-offset-[6px]' : 'text-black/45 hover:text-black/70'
                }`}
                data-testid={`tab-capsule-${t.id}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {shown.map(c => (
              <CapsuleCard key={c.slug} c={c} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-5 border-t border-black/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[560px] text-[13px] leading-relaxed text-[#45494B]">
              Every capsule is fresh-ground Cypher specialty coffee in a recyclable aluminium
              shell — fits any Nespresso® Original machine. Mix a flavour box or set a
              subscription and skip the grocery pods for good.
            </p>
            <StampButton href="/brew-gear" tone="ink" size="md">
              Shop machines &amp; gear
            </StampButton>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
