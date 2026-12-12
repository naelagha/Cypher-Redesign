import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const slides = [
  {
    src: 'https://www.bycypher.com/cdn/shop/files/DRIP_BOX_WEBSITE_BANNER_JULY.png',
    alt: 'Freshly roasted specialty coffee from Cypher Urban Roastery Dubai',
  },
  {
    src: 'https://www.bycypher.com/cdn/shop/files/CYPHER_JETTINO_WEBSITE_BANNER_V4-01.png',
    alt: 'Cypher Automatic Espresso Machines and Coffee Subscription',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[460px] sm:h-[560px] md:h-[640px] overflow-hidden bg-[#141210]">
      <h1 className="sr-only">
        Cypher Urban Roastery — Freshly Roasted Specialty Coffee in Dubai, UAE
      </h1>

      {slides.map((slide, idx) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            className="w-full h-full object-cover object-center"
          />
        </div>
      ))}

      {/* Subtle bottom scrim for CTA legibility */}
      <div
        className="absolute inset-x-0 bottom-0 h-36 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to top, rgba(20,18,16,0.55) 0%, rgba(20,18,16,0) 100%)',
        }}
      />

      {/* Squared slide bars (max 2 slides) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-[2px] bg-[#FAF8F4] transition-all duration-300 ${
              idx === current ? 'w-8 opacity-100' : 'w-3 opacity-45 hover:opacity-80'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Single solid high-contrast primary CTA */}
      <div className="absolute bottom-14 left-6 sm:left-12 md:left-16 z-20">
        <a
          href="#shop-coffee"
          className="inline-flex items-center gap-2 bg-[#231712] text-[#FAF8F4] border border-white/20 text-[14px] font-semibold px-7 sm:px-8 py-3.5 rounded-[8px] transition-colors hover:bg-[#3A271F]"
          data-testid="button-hero-cta"
        >
          <span>Shop coffee beans</span>
          <ArrowRight size={16} strokeWidth={1.75} />
        </a>
      </div>
    </section>
  );
}
