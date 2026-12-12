import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArabicKicker } from '@/components/RoasterStamp';
import { ScallopEdge, SparkleMark } from '@/components/PrintAccents';

export default function SubscriptionSection() {
  const [email, setEmail] = useState('');

  return (
    <section className="relative py-20 px-6 md:px-12 bg-[#202223] border-y border-white/10 overflow-hidden">
      {/* Full-bleed Cypher harvest mural behind a dark scrim */}
      <img
        src="https://www.bycypher.com/cdn/shop/files/SINGLE_ORIGINS_1.jpg?width=1900"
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
      <div className="relative z-10 max-w-[820px] mx-auto text-center">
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
          Save 15% on every order. Cancel anytime.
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
            className="flex-1 bg-white/[0.06] border border-white/20 rounded-[3px] px-4 py-3.5 text-[#FBF5EA] text-[14px] outline-none placeholder:text-white/55 focus:border-[#00B18F] transition-colors"
            data-testid="input-subscription-email"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-[#00B18F] text-black text-[13px] font-semibold px-6 py-3.5 rounded-[3px] hover:bg-[#00B18F]/90 transition-colors whitespace-nowrap"
            data-testid="button-subscribe"
          >
            <span>Subscribe</span>
            <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </form>

        <p className="text-[13px] text-[#FBF5EA]/65">
          Join 2,000+ subscribers · Freshly roasted to order · Direct trade certified · 4.8/5 rated · Cancel anytime.
        </p>
      </div>
    </section>
  );
}
