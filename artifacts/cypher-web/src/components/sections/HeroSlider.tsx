import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';

const slides = [
  "https://www.bycypher.com/cdn/shop/files/CYPHER_JETTINO_WEBSITE_BANNER_V4-01.png",
  "https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png",
  "https://www.bycypher.com/cdn/shop/files/REUSEABLE_CUP_WEBSITE_BANNER_FINAL_1.png",
  "https://www.bycypher.com/cdn/shop/files/DRIP_BOX_WEBSITE_BANNER_JULY.png",
  "https://www.bycypher.com/cdn/shop/files/JUNE_WEB_BANNER-01_NEW_1.jpg"
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[640px] overflow-hidden bg-[#0D0D0D]">
      <h1 className="sr-only">Cypher Urban Roastery — Specialty Coffee &amp; Espresso Subscriptions in Dubai</h1>
      {slides.map((src, idx) => (
        <div 
          key={idx} 
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <img src={src} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" />
        </div>
      ))}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full bg-white transition-all duration-300 ${idx === current ? 'w-6 opacity-100' : 'w-1.5 opacity-40 hover:opacity-75'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-12 left-16 z-20">
        <Link href="#" className="bg-[#231712] text-white border border-white/25 shadow-[0_10px_30px_rgba(0,0,0,0.4)] font-space text-[14px] font-bold tracking-[.08em] px-10 py-4 rounded-lg uppercase transition-all hover:bg-[#3A271F] hover:-translate-y-0.5 inline-block">
          SHOP COFFEE BEANS →
        </Link>
      </div>
    </section>
  );
}
