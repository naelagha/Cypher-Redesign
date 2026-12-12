import { useState, useEffect } from 'react';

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
    <section className="relative h-[460px] sm:h-[560px] md:h-[640px] overflow-hidden bg-[#0D0D0D]">
      <h1 className="sr-only">
        Cypher Urban Roastery — Freshly Roasted Specialty Coffee in Dubai, UAE
      </h1>

      {slides.map((slide, idx) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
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

      {/* Subtle bottom gradient for CTA contrast on mobile and desktop */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to top, rgba(13,13,13,0.6) 0%, rgba(13,13,13,0) 100%)',
        }}
      />

      {/* Slide indicators (max 2 slides) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full bg-white transition-all duration-300 ${
              idx === current ? 'w-7 opacity-100' : 'w-2 opacity-50 hover:opacity-80'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Single solid high-contrast primary CTA */}
      <div className="absolute bottom-14 left-6 sm:left-12 md:left-16 z-20">
        <a
          href="#shop-coffee"
          className="bg-[#231712] text-white border border-white/25 shadow-[0_10px_30px_rgba(0,0,0,0.45)] text-[14px] font-bold tracking-[.08em] px-8 sm:px-10 py-4 rounded-lg uppercase transition-all hover:bg-[#3A271F] hover:-translate-y-0.5 inline-block"
          data-testid="button-hero-cta"
        >
          SHOP COFFEE BEANS →
        </a>
      </div>
    </section>
  );
}
