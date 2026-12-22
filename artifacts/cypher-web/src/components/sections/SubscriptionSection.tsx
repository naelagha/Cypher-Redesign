import { useState } from 'react';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker } from '@/components/RoasterStamp';
import { ScallopEdge, SparkleMark } from '@/components/PrintAccents';
import { TapeStrip } from '@/components/StreetPoster';

export default function SubscriptionSection() {
  const [email, setEmail] = useState('');

  return (
    <section className="relative py-20 px-6 md:px-12 bg-[#202223] border-y border-white/10 overflow-hidden">
      {/* Full-bleed Cypher harvest mural behind a dark scrim */}
      <img
        src="https://www.bycypher.com/cdn/shop/files/SINGLE_ORIGINS_1.jpg?width=1280"
        srcSet="https://www.bycypher.com/cdn/shop/files/SINGLE_ORIGINS_1.jpg?width=768 768w, https://www.bycypher.com/cdn/shop/files/SINGLE_ORIGINS_1.jpg?width=1280 1280w, https://www.bycypher.com/cdn/shop/files/SINGLE_ORIGINS_1.jpg?width=1900 1900w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        loading="lazy"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(23,24,25,0.86) 0%, rgba(23,24,25,0.74) 45%, rgba(23,24,25,0.9) 100%)' }}
      />
      <ScallopEdge fill="#F4EBDB" position="top" />
      <div className="relative z-10 mx-auto max-w-[760px]">
        <TapeStrip className="absolute -left-2 -top-5 z-20" w={96} rotate={-17} />
        <TapeStrip className="absolute -right-3 -top-4 z-20" w={88} rotate={12} />
        <div className="relative rounded-[6px] border-[3px] border-[#F4EBDB]/85 bg-[#141210]/55 px-6 py-11 text-center shadow-[6px_6px_0_rgba(0,0,0,0.55)] backdrop-blur-[2px] [transform:rotate(-0.5deg)] md:px-12 md:py-12">
        <ArabicKicker ar="الاشتراك الشهري" en="Roastery subscription" dark align="center" />
        <div className="flex items-center justify-center gap-3 mb-4">
          <SparkleMark size={16} className="text-[#FBF5EA]/70 hidden sm:inline-block" />
          <h2 className="font-display text-[40px] md:text-[50px] text-[#FBF5EA] uppercase leading-[1.06]">
            Fresh coffee, every week
          </h2>
          <SparkleMark size={16} className="text-[#FBF5EA]/70 hidden sm:inline-block" />
        </div>
        <p className="text-[16px] text-[#FBF5EA]/80 leading-[1.65] mb-3">
          Handpicked specialty roasts delivered to your door — tailored to your taste, delivered on your schedule.
        </p>
        <p className="text-[14px] font-semibold text-[#00B18F] mb-9">
          Club members save 15% on every weekly delivery. Cancel anytime.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-3 max-w-[500px] mx-auto mb-6"
          onSubmit={e => {
            e.preventDefault();
            setEmail('');
          }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="flex-1 bg-[#FBF5EA]/[0.06] border-2 border-[#FBF5EA]/70 rounded-[3px] px-4 py-3.5 text-[#FBF5EA] text-[14px] outline-none placeholder:text-white/55 focus:border-[#00B18F] focus:shadow-[3px_3px_0_#00B18F] transition-all"
            data-testid="input-subscription-email"
          />
          <StampButton as="button" type="submit" tone="green" className="whitespace-nowrap" data-testid="button-subscribe">
            Subscribe
          </StampButton>
        </form>

        <p className="text-[13px] text-[#FBF5EA]/65">
          Freshly roasted to order · Direct trade, origin-direct · Shipped worldwide · Cancel anytime.
        </p>
        </div>
      </div>
    </section>
  );
}
