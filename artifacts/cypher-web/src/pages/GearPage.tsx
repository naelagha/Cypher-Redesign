import { useEffect } from 'react';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker, StampTag } from '@/components/RoasterStamp';
import { ScallopEdge } from '@/components/PrintAccents';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';
import { CipherWatermark, SunRayBurst } from '@/components/BrandArtwork';
import { EngravedDivider } from '@/components/EngravedDivider';
import DecodeText from '@/components/DecodeText';
import { useCart } from '@/context/CartContext';
import { formatDhs } from '@/lib/catalog';
import { GEAR_MACHINES, GEAR_ITEMS, GEAR_TIERS, GearMachine, GearItem } from '@/lib/brewgear';

function MachineCard({ m }: { m: GearMachine }) {
  const { addItem } = useCart();
  const add = () =>
    addItem({
      key: `gear-${m.name}`,
      productId: `gear-${m.name}`,
      name: `${m.brand} ${m.name}`.replace(`${m.brand} ${m.brand}`, m.brand),
      image: m.img,
      unitPrice: m.price,
      variantLabel: m.desc,
      category: 'machine',
    });
  return (
    <article className="flex flex-col overflow-hidden rounded-[5px] border-2 border-black bg-[#FBF5EA] shadow-[3px_3px_0_rgba(0,0,0,0.25)]">
      <div className="relative flex h-[200px] items-center justify-center overflow-hidden border-b border-black/12 bg-white p-5">
        <ProductStage accent={stageAccentFor(m.name)} />
        <img src={m.img} alt={`${m.brand} ${m.name}`} loading="lazy" className="relative z-10 h-full w-full object-contain" />
        <span className="absolute left-3 top-3 z-20">
          <StampTag tone="ink">{m.brand}</StampTag>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[18px] uppercase leading-[1.0] text-black">{m.name}</h3>
        <p className="mt-1 font-stamp text-[9.5px] uppercase tracking-[0.06em] text-[#45494B]">{m.desc}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <span className="font-display text-[18px] text-black tabular-nums">{formatDhs(m.price)}</span>
          <StampButton as="button" onClick={add} tone="ink" size="sm">
            Add to cart
          </StampButton>
        </div>
      </div>
    </article>
  );
}

function GadgetCard({ g }: { g: GearItem }) {
  const { addItem } = useCart();
  const add = () =>
    addItem({
      key: `gear-${g.name}`,
      productId: `gear-${g.name}`,
      name: g.name,
      image: g.img,
      unitPrice: g.price,
      variantLabel: g.cat,
      category: 'gear',
    });
  return (
    <article className="flex flex-col overflow-hidden rounded-[5px] border-2 border-black bg-[#FBF5EA] shadow-[3px_3px_0_rgba(0,0,0,0.25)]">
      <div className="relative flex h-[150px] items-center justify-center overflow-hidden border-b border-black/12 bg-white p-4">
        <ProductStage accent={stageAccentFor(g.name)} />
        <img src={g.img} alt={g.name} loading="lazy" className="relative z-10 h-full w-full object-contain" />
        <span className="absolute left-2.5 top-2.5 z-20">
          <StampTag tone="muted">{g.cat}</StampTag>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="font-stamp text-[12.5px] font-bold uppercase leading-tight tracking-[0.03em] text-black">{g.name}</h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <span className="font-display text-[15px] text-black tabular-nums">{formatDhs(g.price)}</span>
          <StampButton as="button" onClick={add} tone="ink" size="sm">
            Add
          </StampButton>
        </div>
      </div>
    </article>
  );
}

export default function GearPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Brew Gear — Espresso Machines & Equipment | Cypher Urban Roastery';
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4EBDB]">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#202223] text-[#FBF5EA]">
          <div aria-hidden="true" className="h-[3px] w-full bg-[#00B18F]" />
          <SunRayBurst color="#00B18F" opacity={0.18} anchor={[0.82, 1]} />
          <CipherWatermark color="#FBF5EA" opacity={0.05} size={170} />
          <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <ArabicKicker ar="معدّات التحضير" en="Brew Gear" dark />
                <h1 className="mt-1 font-display text-[40px] uppercase leading-[0.95] sm:text-[58px] md:text-[68px]">
                  <DecodeText as="span" text="Machines &" />
                  <br className="hidden sm:block" />{' '}
                  <DecodeText as="span" text="equipment." />
                </h1>
              </div>
              <p className="max-w-[440px] text-[15px] leading-[1.7] text-white/70 md:text-right">
                From our own one-touch JL machines to La Marzocco icons, plus the grinders,
                scales and kettles that make the difference. Curated, UAE-serviced, shipped
                across the Emirates.
              </p>
            </div>
          </div>
          <ScallopEdge fill="#F4EBDB" position="bottom" />
        </section>

        {/* Machines by tier */}
        <section className="mx-auto max-w-[1400px] px-6 py-14 md:px-12 md:py-16">
          {GEAR_TIERS.map((tier, ti) => {
            const items = GEAR_MACHINES.filter(m => m.tier === tier.id);
            if (!items.length) return null;
            return (
              <div key={tier.id}>
                <div className="mb-5 flex flex-col gap-1 border-b border-black/15 pb-3 sm:flex-row sm:items-end sm:justify-between">
                  <h2 className="font-display text-[26px] uppercase leading-none text-black md:text-[30px]">{tier.label}</h2>
                  <p className="text-[13px] text-[#45494B]">{tier.blurb}</p>
                </div>
                <div
                  className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                    items.length <= 2
                      ? 'lg:max-w-[880px] lg:grid-cols-2'
                      : items.length === 3
                        ? 'lg:grid-cols-3'
                        : 'lg:grid-cols-4'
                  }`}
                >
                  {items.map(m => (
                    <MachineCard key={m.name} m={m} />
                  ))}
                </div>
                {ti < GEAR_TIERS.length - 1 && <EngravedDivider tone="green" className="my-11" />}
              </div>
            );
          })}
        </section>

        {/* Gadgets */}
        <section className="border-t border-black/12 bg-[#FBF5EA]">
          <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-12 md:py-16">
            <div className="mb-5 flex flex-col gap-1 border-b border-black/15 pb-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <ArabicKicker ar="أدوات" en="Grinders · Scales · Kettles · Brewing" />
                <h2 className="mt-1 font-display text-[26px] uppercase leading-none text-black md:text-[30px]">The gear kit</h2>
              </div>
              <p className="max-w-[360px] text-[13px] text-[#45494B]">
                The tools behind a repeatable cup — hand-picked from Comandante, Baratza, Acaia,
                Timemore and more.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {GEAR_ITEMS.map(g => (
                <GadgetCard key={g.name} g={g} />
              ))}
            </div>

            <div className="mt-12 flex flex-col items-start gap-5 border-t border-black/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[560px] text-[13px] leading-relaxed text-[#45494B]">
                Every machine is backed by UAE warranty and local servicing. Pair any setup with a
                Cypher Club subscription and we&apos;ll keep the hopper full.
              </p>
              <div className="flex flex-wrap gap-3">
                <StampButton href="/subscription" tone="ink" size="md">
                  Machine + coffee plans
                </StampButton>
                <StampButton href="/#shop-coffee" tone="cream" size="md">
                  Shop coffee
                </StampButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
