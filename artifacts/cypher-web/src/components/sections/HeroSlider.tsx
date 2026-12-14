import { useState, useEffect } from 'react';
import { StampButton } from '@/components/StampButton';
import { StampTag } from '@/components/RoasterStamp';
import { SparkleMark } from '@/components/PrintAccents';
import { CipherWatermark } from '@/components/BrandArtwork';

const slides = [
  {
    id: 'coffee-beans',
    arabic: 'محمصة سايفر · دبي',
    kicker: 'Specialty Coffee Roastery',
    headline: 'ROASTED FRESH IN DUBAI.',
    sub: 'Single-origin Arabica, roasted weekly in Dubai. Shipped worldwide.',
    ctaLabel: 'Shop coffee beans',
    ctaHref: '/#shop-coffee',
    blockColor: '#00B18F',
    bandColor: '#F6B50B',
    badgeText: 'NEW HARVEST',
    badgeTone: 'cherry' as const,
    productImg: '/bags/chanzo.png',
    productAlt: 'Chanzo Single Origin Uganda 250g coffee bag by Cypher Urban Roastery',
    productCaption: 'CHANZO · UGANDA · WASHED',
  },
  {
    id: 'drip-subscription',
    arabic: 'قهوة مختصة · اشتراك',
    kicker: 'Drip Box & Espresso Plans',
    headline: 'SIP ANYWHERE. SAVE MONTHLY.',
    sub: 'Drip bags and machine subscriptions. Fresh beans, delivered monthly.',
    ctaLabel: 'Explore subscriptions',
    ctaHref: '/subscription',
    blockColor: '#334FB4',
    bandColor: '#F6B50B',
    badgeText: 'SUBSCRIPTION',
    badgeTone: 'gold' as const,
    productImg: '/bags/dripbox.png',
    productAlt: 'Cypher Specialty Drip Coffee Box',
    productCaption: 'DRIP BOX · 10 SINGLE SERVES',
  },
  {
    id: 'guji-single-origin',
    arabic: 'أصل واحد · إثيوبيا',
    kicker: 'Flagship Single Origin',
    headline: 'MEET THE GUJI.',
    sub: 'Ethiopia Guji, natural process — jasmine, stone fruit and a syrupy finish.',
    ctaLabel: 'Shop single origins',
    ctaHref: '/#shop-coffee',
    blockColor: '#E23A2E',
    bandColor: '#F6B50B',
    badgeText: 'LIMITED LOT',
    badgeTone: 'cherry' as const,
    productImg: '/bags/guji.png',
    productAlt: 'Guji Ethiopia single origin coffee by Cypher Urban Roastery',
    productCaption: 'GUJI · ETHIOPIA · NATURAL',
  },
];

function RotatingStampBadge() {
  return (
    <div
      className="relative w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] rounded-full bg-[#FBF5EA] border-2 border-black flex items-center justify-center select-none shadow-[2px_2px_0_rgba(0,0,0,0.22)]"
      aria-hidden="true"
    >
      <div className="absolute inset-[4px] rounded-full border border-dashed border-black/35 pointer-events-none" />
      <svg
        viewBox="0 0 120 120"
        className="w-[94px] h-[94px] sm:w-[106px] sm:h-[106px] animate-stamp-spin"
      >
        <defs>
          <path
            id="cypherStampCircle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#000000"
          fontSize="8.8"
          fontWeight="600"
          fontFamily="'IBM Plex Mono', monospace"
          letterSpacing="1.6"
        >
          <textPath href="#cypherStampCircle" startOffset="0%">
            SPECIALTY GRADE · DIRECT TRADE · ROASTED FRESH ·
          </textPath>
        </text>
      </svg>
      <span className="absolute font-display text-[13px] text-black tracking-tight">
        CYP
      </span>
    </div>
  );
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Preload every slide's product image so a slide change swaps instantly —
  // otherwise the caption updates before the new image loads and you briefly
  // see the previous bag under the new label.
  useEffect(() => {
    slides.forEach(s => { const img = new Image(); img.src = s.productImg; });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative bg-[#F4EBDB] border-b border-black/15 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 lg:min-h-[600px]">
        {/* Left — Warm Cream Poster Typography Column */}
        <div className="lg:col-span-6 px-6 sm:px-10 md:px-14 py-10 sm:py-12 md:py-16 flex flex-col justify-start lg:justify-between bg-[#F4EBDB] relative z-10">
          <div key={current} className="cy-hero-text">
            <div className="mb-6 flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-y-1 sm:flex-row sm:items-center sm:gap-x-2.5">
                <span
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-[15px] sm:text-[16px] font-bold leading-tight text-[#334FB4]"
                >
                  {slide.arabic}
                </span>
                <span className="hidden text-black/25 sm:inline">/</span>
                <span className="font-stamp text-[11px] font-semibold uppercase tracking-[0.06em] text-[#45494B]">
                  {slide.kicker}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <SparkleMark size={15} className="hidden text-black sm:inline" />
                <StampTag tone={slide.badgeTone}>{slide.badgeText}</StampTag>
              </div>
            </div>

            <h1 className="font-display text-[44px] sm:text-[56px] md:text-[64px] text-black leading-[0.98] uppercase mb-5">
              {slide.headline}
            </h1>

            <p className="text-[16px] sm:text-[17px] text-[#45494B] leading-[1.6] max-w-[480px] mb-8">
              {slide.sub}
            </p>

            {/* Single solid high-contrast primary CTA */}
            <div className="flex items-center gap-4 flex-wrap">
              <StampButton href={slide.ctaHref} tone="ink" size="lg" data-testid="button-hero-cta">
                {slide.ctaLabel}
              </StampButton>
              <span className="font-stamp text-[11px] uppercase tracking-[0.05em] text-[#45494B]">
                Free UAE shipping over Dhs. 150.00
              </span>
            </div>
          </div>

          {/* Slide switcher (max 2 slides) */}
          <div className="flex items-center gap-3 mt-10 pt-6 border-t border-black/10">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-[2px] transition-all duration-300 ${
                  idx === current
                    ? 'w-10 bg-black'
                    : 'w-4 bg-black/25 hover:bg-black/50'
                }`}
              />
            ))}
            <span className="ml-auto font-stamp text-[11px] uppercase tracking-[0.06em] text-[#45494B]">
              0{current + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        {/* Right — Flat Saturated Colour Block + Contrasting Diagonal Band */}
        <div
          className="lg:col-span-6 relative min-h-[380px] sm:min-h-[440px] lg:min-h-full flex items-center justify-center p-8 sm:p-12 overflow-hidden border-t lg:border-t-0 lg:border-l border-black/15 transition-colors duration-500"
          style={{ backgroundColor: slide.blockColor }}
        >
          {/* Bold flat diagonal poster band behind product */}
          <div
            className="absolute -left-24 -right-24 h-[140px] sm:h-[170px] -rotate-12 pointer-events-none border-y-2 border-black/15"
            style={{ backgroundColor: slide.bandColor }}
          />

          {/* شيفرة cipher watermark — the brand's own name as engraved texture */}
          <CipherWatermark color="#FBF5EA" opacity={0.07} size={150} />

          {/* Engraved mihrab arch + radiating sunburst — the arch & sun motif straight
              off Cypher's bag labels, so the hero frames the bag the way the pack does. */}
          <svg aria-hidden="true" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full text-black/[0.16]">
            <g fill="none" stroke="currentColor">
              {Array.from({ length: 25 }).map((_, i) => {
                const a = Math.PI * (i / 24);
                return <line key={i} x1="200" y1="200" x2={200 - Math.cos(a) * 420} y2={200 - Math.sin(a) * 420} strokeWidth="0.7" opacity="0.8" />;
              })}
              {/* concentric engraved arches */}
              <path d="M78 480 L78 196 A122 122 0 0 1 322 196 L322 480" strokeWidth="1.4" />
              <path d="M94 480 L94 200 A106 106 0 0 1 306 200 L306 480" strokeWidth="0.9" />
              <path d="M110 480 L110 204 A90 90 0 0 1 290 204 L290 480" strokeWidth="0.6" strokeDasharray="1.5 4" />
              {/* keystone tick */}
              <line x1="200" y1="74" x2="200" y2="104" strokeWidth="1.2" />
            </g>
          </svg>

          {/* Subtle riso grid hairline frame */}
          <div className="absolute inset-5 border border-black/15 rounded-[3px] pointer-events-none" />

          {/* Product artwork — cleaned bag PNGs (baked studio reflection removed in
              /public/bags), so the bag sits clean on the colour block with a real
              CSS contact shadow. */}
          <div key={current} className="cy-hero-img relative z-10 flex flex-col items-center">
            <div className="cy-hero-float cy-bag-shadow">
              <img
                src={slide.productImg}
                width={320}
                height={340}
                alt={slide.productAlt}
                loading="eager"
                fetchPriority={current === 0 ? 'high' : 'auto'}
                className="w-[230px] sm:w-[290px] md:w-[320px] h-[270px] sm:h-[340px] object-contain"
              />
            </div>
            <div className="mt-4 bg-[#FBF5EA] border border-black/20 rounded-[4px] px-3 py-1 font-stamp text-[11px] font-semibold uppercase tracking-[0.06em] text-black">
              {slide.productCaption}
            </div>
          </div>

          {/* Rotating circular stamp badge — signature poster detail */}
          <div className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20">
            <RotatingStampBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
