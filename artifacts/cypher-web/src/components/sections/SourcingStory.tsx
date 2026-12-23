import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { CoffeeCherrySprig } from '@/components/PrintAccents';
import { PlayfulBlobs } from '@/components/PlayfulBlobs';

/**
 * "A coffee company first" — the direct-trade sourcing beat.
 *
 * Cypher's least-told, most credible truth: roughly half the business is trading
 * green coffee, bought direct on long relationships rather than spot prices, then
 * graded, cupped and roasted in Al Quoz. A quote-driven editorial beat, in the
 * brand's own documented voice (patience · transparency · craft). Signed as the
 * roastery, not a named individual.
 */

const PRINCIPLES = [
  { k: 'Patience', en: 'We buy for the long term', ar: 'صبر', accent: '#00B18F' },
  { k: 'Transparency', en: 'Prices and partners, in the open', ar: 'شفافية', accent: '#D83A2C' },
  { k: 'Craft', en: 'Graded, cupped, roasted in Dubai', ar: 'حِرفة', accent: '#F3C13C' },
];

export default function SourcingStory() {
  return (
    <section className="relative overflow-hidden bg-[#FBF5EA] py-20 md:py-24">
      {/* faint halftone + hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{ backgroundImage: 'radial-gradient(#00000018 1px, transparent 1px)', backgroundSize: '16px 16px' }}
      />
      <PlayfulBlobs variant="cool" opacity={0.17} />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <ArabicKicker ar="من المصدر" en="Straight from the source" />
            <h2 className="mt-1 font-display text-[34px] uppercase leading-[0.98] text-[#202223] sm:text-[48px] md:text-[56px]">
              A coffee company first.
            </h2>
          </div>
          <CoffeeCherrySprig size={58} className="hidden md:block" />
        </div>

        {/* the pull-quote — the soul of the sourcing ethos, in brand voice */}
        <figure data-reveal className="relative mt-12 border-y-2 border-black/15 py-10 md:py-12">
          <span
            aria-hidden="true"
            className="absolute -top-2 left-0 font-display text-[90px] leading-none text-[#E23A2E]/25 md:text-[120px]"
          >
            &ldquo;
          </span>
          <blockquote className="mx-auto max-w-[920px] text-center">
            <p className="font-display text-[24px] uppercase leading-[1.12] text-[#202223] sm:text-[32px] md:text-[40px]">
              When a producer hears &lsquo;Dubai&rsquo;, they expect a dollar sign.
              We&rsquo;d rather they expect us&nbsp;— back again next harvest.
            </p>
          </blockquote>
          <figcaption className="mt-7 text-center font-stamp text-[11px] uppercase tracking-[0.14em] text-[#45494B]">
            How Cypher sources · direct trade since 2017
          </figcaption>
        </figure>

        {/* the explanation + principles */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_1.35fr] lg:gap-16">
          <div data-reveal>
            <p className="text-[16px] leading-[1.75] text-[#303333]">
              Half of what we do isn&rsquo;t roasting at all — it&rsquo;s trading green coffee,
              bought direct from the people who grow it. We buy on relationships, not spot prices:
              origins that come back year after year, graded and cupped and roasted in our own
              Al&nbsp;Quoz facility.
            </p>
            <div className="mt-7">
              <StampButton href="/#our-story" tone="ink" size="md">
                Read the Cypher story
              </StampButton>
            </div>
          </div>

          <div data-reveal className="grid gap-3 sm:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <article
                key={p.k}
                data-reveal
                data-reveal-delay={`${i * 90}`}
                className="relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[4px] border-2 border-black bg-white/60 p-5 shadow-[4px_4px_0_rgba(0,0,0,0.9)]"
              >
                <span className="absolute inset-x-0 top-0 h-[5px]" style={{ backgroundColor: p.accent }} aria-hidden="true" />
                <span className="font-arabic text-[22px] font-bold leading-none" style={{ color: p.accent }} lang="ar" dir="rtl">
                  {p.ar}
                </span>
                <div>
                  <h3 className="font-display text-[15px] uppercase leading-none tracking-tight text-[#202223]">{p.k}</h3>
                  <p className="mt-2 text-[12.5px] leading-[1.45] text-[#45494B]">{p.en}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
