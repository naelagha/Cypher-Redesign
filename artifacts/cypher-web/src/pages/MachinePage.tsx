import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import { Check, ShieldCheck, Star, Repeat } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { StampButton } from '@/components/StampButton';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { ArabicKicker, StampTag } from '@/components/RoasterStamp';
import { PrintRosetteSeal } from '@/components/PrintAccents';
import { ProductStage } from '@/components/ProductStage';
import BnplNote from '@/components/BnplNote';
import StickyBuyBar from '@/components/StickyBuyBar';
import { findMachine, MACHINE_DETAILS } from '@/lib/machines';
import { formatDhs } from '@/lib/catalog';

export default function MachinePage() {
  const params = useParams<{ slug?: string }>();
  const machine = useMemo(() => findMachine(params.slug), [params.slug]);
  const { addItem } = useCart();
  const [plan, setPlan] = useState<'outright' | 'club'>('outright');
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setActiveImg(0);
    setPlan('outright');
  }, [machine?.id]);

  useEffect(() => {
    if (!machine) return;
    const prev = document.title;
    document.title = `${machine.name} | Cypher Urban Roastery`;
    return () => { document.title = prev; };
  }, [machine]);

  if (!machine) {
    return (
      <div className="min-h-[100dvh] bg-[#F4EBDB] text-black">
        <SiteHeader />
        <main className="mx-auto max-w-4xl px-5 py-24 text-center">
          <p className="font-stamp text-xs uppercase tracking-[.15em] text-[#334FB4]">Machine not found</p>
          <h1 className="mt-4 text-4xl">THIS MACHINE IS OFF THE SHELF.</h1>
          <div className="mt-8 flex justify-center">
            <StampButton href="/#machines" tone="ink" size="md">Back to machines</StampButton>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const isClub = plan === 'club';
  const displayPrice = isClub ? machine.subMonthly : machine.price;
  const priceNote = isClub ? '/mo' : undefined;
  const other = MACHINE_DETAILS.find(m => m.id !== machine.id);
  const gallery = machine.gallery;
  const activeImage = gallery[activeImg] ?? gallery[0];

  const handleAdd = () => {
    addItem({
      key: `${machine.id}-${plan}`,
      productId: machine.id,
      name: machine.name,
      image: machine.gallery[0].src,
      unitPrice: displayPrice,
      variantLabel: isClub ? `Club plan · from ${formatDhs(machine.subMonthly)}/mo` : 'Buy outright',
      isSubscription: isClub,
      category: 'capsules-machines',
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4EBDB] text-black pb-20 lg:pb-0">
      <SiteHeader />
      <main>
        {/* Breadcrumb */}
        <div className="border-b border-black/15 bg-[#FBF5EA] px-4 py-3 sm:px-7">
          <div className="mx-auto flex max-w-[1360px] items-center gap-2 font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]">
            <Link href="/" className="hover:text-[#334FB4]">Roastery</Link>
            <span aria-hidden="true">/</span>
            <a href="/#machines" className="hover:text-[#334FB4]">Machines</a>
            <span aria-hidden="true">/</span>
            <span className="text-black">{machine.name}</span>
          </div>
        </div>

        {/* Purchase area */}
        <section className="mx-auto grid max-w-[1360px] grid-cols-1 gap-0 lg:grid-cols-[1.03fr_.97fr] lg:gap-12 lg:px-7 lg:py-9">
          {/* Gallery */}
          <div className="relative order-2 flex min-h-[360px] flex-col overflow-hidden bg-[#334FB4] sm:min-h-[520px] lg:order-1 lg:min-h-[640px]">
            <ProductStage accent="#F6B50B" tone="dark" />
            <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2 sm:left-6 sm:top-6">
              <StampTag tone="gold">{machine.badge}</StampTag>
              <StampTag tone="muted">{machine.kicker}</StampTag>
            </div>
            <div className="relative z-[1] flex flex-1 items-center justify-center px-8 pb-7 pt-16">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[420px] w-full max-w-[440px] object-contain drop-shadow-[8px_10px_0_rgba(0,0,0,.18)]"
                data-testid="img-machine-main"
              />
              <div className="absolute bottom-5 right-5 z-10 hidden sm:block">
                <PrintRosetteSeal idSuffix={`machine-${machine.id}`} sizeClass="w-[86px] h-[86px]" centerLabel="CYP" />
              </div>
            </div>
            {gallery.length > 1 && (
              <div className="relative z-[1] flex flex-wrap items-center gap-2 border-t border-black/20 bg-[#FBF5EA]/90 px-4 py-3">
                {gallery.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    aria-label={`Show ${image.label}`}
                    aria-pressed={activeImg === index}
                    onClick={() => setActiveImg(index)}
                    className={`flex min-h-10 items-center gap-2 border px-2 py-1 font-stamp text-[9px] uppercase tracking-[.06em] transition-colors ${
                      activeImg === index ? 'border-black bg-[#F6B50B]' : 'border-black/25 bg-[#FBF5EA] hover:border-black'
                    }`}
                  >
                    <img src={image.src} alt="" className="h-7 w-7 object-contain" loading="lazy" />
                    <span>{image.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details / buy box */}
          <div className="order-1 px-5 pb-8 pt-7 sm:px-8 lg:order-2 lg:px-0 lg:py-3">
            <ArabicKicker ar="مكائن الإسبريسو" en={machine.kicker} />
            <h1 className="mt-2 text-[36px] leading-[.95] sm:text-[52px]" data-testid="text-machine-title">{machine.name}</h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#303333]">{machine.tagline}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-y border-black/15 py-3">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Star size={16} className="fill-[#F6B50B] text-black" />
                <span data-testid="text-machine-rating">{machine.rating.toFixed(1)}</span>
              </span>
              <span className="text-sm text-[#45494B]">{machine.reviewCount} ratings</span>
              <span className="h-4 w-px bg-black/20" aria-hidden="true" />
              {machine.specs.slice(0, 2).map(([, v]) => <StampTag key={v} tone="cobalt">{v}</StampTag>)}
            </div>

            {/* Highlights */}
            <ul className="mt-4 grid gap-2">
              {machine.highlights.map(h => (
                <li key={h} className="flex items-start gap-2.5 text-[14px] leading-snug text-[#303333]">
                  <Check size={16} className="mt-0.5 shrink-0 text-[#006854]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Plan selector */}
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label="Choose how to buy">
              <button
                type="button"
                aria-pressed={!isClub}
                data-testid="button-plan-outright"
                onClick={() => setPlan('outright')}
                className={`rounded-[3px] border-2 border-black p-3.5 text-left transition-transform duration-100 ${!isClub ? 'bg-black text-[#F4EBDB] translate-x-[2px] translate-y-[2px] shadow-none' : 'bg-[#FBF5EA] text-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'}`}
              >
                <span className="block font-stamp text-[10px] uppercase tracking-[.08em] opacity-80">Buy outright</span>
                <span className="mt-1 block font-display text-[20px] tabular-nums">{formatDhs(machine.price)}</span>
              </button>
              <button
                type="button"
                aria-pressed={isClub}
                data-testid="button-plan-club"
                onClick={() => setPlan('club')}
                className={`rounded-[3px] border-2 border-black p-3.5 text-left transition-transform duration-100 ${isClub ? 'bg-[#00B18F] text-black translate-x-[2px] translate-y-[2px] shadow-none' : 'bg-[#FBF5EA] text-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'}`}
              >
                <span className="block font-stamp text-[10px] uppercase tracking-[.08em] opacity-80">Club plan · machine + coffee</span>
                <span className="mt-1 block font-display text-[20px] tabular-nums">{formatDhs(machine.subMonthly)}<span className="text-[13px]">/mo</span></span>
              </button>
            </div>

            {/* Price + CTA */}
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]">{isClub ? 'Monthly · machine + coffee' : 'One-time'}</p>
                <p className="mt-0.5 font-display text-[28px] tabular-nums" data-testid="text-machine-price">
                  {formatDhs(displayPrice)}{isClub && <span className="text-[15px]">/mo</span>}
                </p>
                {!isClub && <BnplNote amount={machine.price} className="mt-1" />}
              </div>
              <StampButton as="button" onClick={handleAdd} tone="ink" size="lg" className="min-h-[52px] flex-1 sm:flex-none sm:min-w-[210px]" data-testid="button-machine-add">
                {added ? <><Check size={17} /> Added to bag</> : isClub ? 'Start Club plan' : 'Add to cart'}
              </StampButton>
            </div>

            <div className="mt-3 flex items-center gap-1.5 border-t border-black/15 pt-3 text-xs text-[#303333]">
              <ShieldCheck size={14} className="shrink-0 text-black" />
              <span>{machine.warranty}</span>
            </div>

            <Link href="/subscription" data-testid="link-machine-club" className="mt-4 flex min-h-11 items-center justify-between gap-2 border-b-2 border-black pb-2 font-stamp text-xs uppercase tracking-[.04em] hover:text-[#334FB4]">
              <span className="inline-flex items-center gap-2"><Repeat size={14} /> Machine + coffee, one subscription</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* Specs + in the box */}
        <section className="border-y border-black/15 bg-[#FBF5EA] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-machine-specs">
          <div className="mx-auto max-w-[1240px]">
            <ArabicKicker ar="المواصفات" en="The spec sheet" />
            <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="max-w-2xl text-[32px] leading-[.98] sm:text-[48px]">BUILT TO PULL<br className="hidden sm:block" /> A PROPER SHOT.</h2>
              <p className="max-w-sm text-sm leading-relaxed text-[#45494B]">Spec values are indicative for this preview — confirm final figures on the product sheet before you order.</p>
            </div>
            <dl className="grid grid-cols-2 border-l border-t border-black/20 sm:grid-cols-3 lg:grid-cols-4">
              {machine.specs.map(([label, value]) => (
                <div key={label} className="min-h-[92px] border-b border-r border-black/20 p-3.5 sm:p-4" data-testid={`machine-spec-${label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <dt className="font-stamp text-[9px] uppercase tracking-[.12em] text-[#334FB4]">{label}</dt>
                  <dd className="mt-2 text-[14px] font-bold leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]">In the box</span>
              {machine.inBox.map(item => <StampTag key={item} tone="muted">{item}</StampTag>)}
            </div>
          </div>
        </section>

        {/* Club financing beat */}
        <section className="relative bg-[#334FB4] px-5 py-14 text-[#F4EBDB] sm:px-8 sm:py-20" data-testid="section-machine-club">
          <div className="mx-auto grid max-w-[1240px] gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <ArabicKicker ar="نادي سايفر" en="The smartest way to own it" onColorBlock />
              <h2 className="text-[34px] leading-[.98] sm:text-[48px]">GET THE MACHINE.<br />SUBSCRIBE TO THE COFFEE.</h2>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-white/85">
                On a Cypher Club plan the {machine.name} lands for <strong>{formatDhs(machine.subMonthly)}/mo</strong>, bundled with fresh coffee delivered to you. The machine is yours after 12 months. Cancel anytime (see terms).
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <StampTag tone="gold">Machine included</StampTag>
                <StampTag tone="muted">Yours after 12 months</StampTag>
                <StampTag tone="muted">Fresh coffee, monthly</StampTag>
              </div>
            </div>
            <div className="border-2 border-black bg-[#FBF5EA] p-5 text-black shadow-[5px_5px_0_rgba(0,0,0,0.9)]">
              <p className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]">Two ways to own</p>
              <div className="mt-3 grid gap-3">
                <div className="flex items-end justify-between border-b border-black/15 pb-3">
                  <div><p className="font-display text-[15px] uppercase">Buy outright</p><p className="text-xs text-[#45494B]">One payment · yours today</p></div>
                  <p className="font-display text-[20px] tabular-nums">{formatDhs(machine.price)}</p>
                </div>
                <div className="flex items-end justify-between">
                  <div><p className="font-display text-[15px] uppercase">Club plan</p><p className="text-xs text-[#45494B]">Machine + coffee monthly</p></div>
                  <p className="font-display text-[20px] tabular-nums">{formatDhs(machine.subMonthly)}<span className="text-[12px]">/mo</span></p>
                </div>
              </div>
              <StampButton href="/subscription" tone="green" size="md" block className="mt-4">Build my Club plan</StampButton>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-[1000px] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-machine-faq">
          <ArabicKicker ar="أسئلة شائعة" en="Good to know" />
          <h2 className="mb-6 text-[30px] leading-none sm:text-[42px]">QUESTIONS, ANSWERED.</h2>
          <div className="grid gap-px border border-black/20 bg-black/20">
            {machine.faq.map(({ q, a }) => (
              <div key={q} className="bg-[#FBF5EA] p-5 sm:p-6">
                <h3 className="font-display text-[15px] uppercase">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#45494B]">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews (clearly-labeled demo content, matching the coffee PDP convention) */}
        <section className="bg-[#202223] px-5 py-12 text-[#FBF5EA] sm:px-8 sm:py-16" data-testid="section-machine-reviews">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col justify-between gap-5 border-b border-white/20 pb-6 sm:flex-row sm:items-end">
              <div>
                <ArabicKicker ar="آراء العملاء" en="Owner reviews · demo" dark />
                <h2 className="text-[30px] sm:text-[44px]">WHAT OWNERS SAY.</h2>
              </div>
              <div className="flex items-end gap-3">
                <span className="font-display text-5xl tabular-nums">{machine.rating.toFixed(1)}</span>
                <div className="pb-1">
                  <div className="flex gap-0.5 text-[#F6B50B]" aria-label={`${machine.rating} out of 5`}>{[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-current" />)}</div>
                  <p className="mt-1 text-xs text-white/70">{machine.reviewCount} ratings · demo aggregate</p>
                </div>
              </div>
            </div>
            <p className="mt-5 inline-block border border-[#F6B50B] px-2 py-1 font-stamp text-[10px] uppercase tracking-[.12em] text-[#F6B50B]">Demo content only · illustrative, not verified testimonials</p>
            <div className="mt-5 grid gap-px border border-white/20 bg-white/20 md:grid-cols-3">
              {machine.reviews.map((r, i) => (
                <article key={r.title} className="bg-[#202223] p-5 sm:p-6" data-testid={`machine-review-${i + 1}`}>
                  <p className="font-display text-sm uppercase">{r.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">“{r.copy}”</p>
                  <p className="mt-4 font-stamp text-[9px] uppercase tracking-[.1em] text-[#00B18F]">Sample reviewer · demo content</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-sell: the other machine */}
        {other && (
          <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-machine-cross">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <ArabicKicker ar="قارن" en="Compare the range" />
                <h2 className="text-[30px] sm:text-[42px]">NOT THIS ONE?</h2>
              </div>
              <a href="/#machines" className="inline-flex min-h-10 items-center font-stamp text-xs uppercase tracking-[.04em] underline underline-offset-4 decoration-2 hover:text-[#334FB4]">All machines</a>
            </div>
            <Link href={`/machine/${other.slug}`} className="mt-5 grid grid-cols-[110px_1fr_auto] items-center gap-4 border-2 border-black bg-[#FBF5EA] p-4 shadow-[3px_3px_0_rgba(0,0,0,0.9)] transition-transform hover:-translate-y-[1px]" data-testid="link-other-machine">
              <div className="relative flex h-[90px] items-center justify-center bg-[#334FB4]">
                <ProductStage accent="#F6B50B" tone="dark" />
                <img src={other.gallery[0].src} alt={other.name} className="relative z-[1] h-full w-full object-contain p-2" loading="lazy" />
              </div>
              <div>
                <p className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#334FB4]">{other.kicker}</p>
                <h3 className="mt-1 font-display text-[18px] uppercase leading-tight">{other.name}</h3>
                <p className="mt-1 text-sm text-[#45494B]">From {formatDhs(other.price)} · or {formatDhs(other.subMonthly)}/mo on the Club</p>
              </div>
              <span className="font-stamp text-[11px] uppercase tracking-[.06em] underline underline-offset-4 decoration-2">View →</span>
            </Link>
          </section>
        )}
      </main>
      <SiteFooter />

      <StickyBuyBar
        name={machine.name}
        price={displayPrice}
        priceNote={priceNote}
        onAdd={handleAdd}
        added={added}
        ctaLabel={isClub ? 'Start plan' : 'Add to cart'}
      />
    </div>
  );
}
