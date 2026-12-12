import { useState } from 'react';

export default function SubscriptionSection() {
  const [email, setEmail] = useState('');

  return (
    <section
      className="py-20 px-6 md:px-12"
      style={{ background: 'linear-gradient(135deg, #0D0D0D 0%, #0f2520 100%)' }}
    >
      <div className="max-w-[900px] mx-auto text-center">
        <p className="text-[12px] font-bold tracking-[.12em] uppercase text-[#00B18F] mb-4">
          Never Run Out
        </p>
        <h2 className="font-serif text-[48px] font-bold text-white mb-4">
          Fresh Coffee,<br /><em className="text-[#C8A96E] italic">Every Week</em>
        </h2>
        <p className="text-[16px] text-[#C8C4BE] leading-[1.6] mb-4">
          Handpicked specialty roasts delivered to your door — tailored to your taste, delivered on your schedule.
        </p>
        <p className="text-[14px] font-semibold text-[#C8A96E] tracking-[.04em] mb-10">
          Save 15% on every order. Cancel anytime.
        </p>

        <form
          className="flex gap-3 max-w-[500px] mx-auto mb-6"
          onSubmit={e => { e.preventDefault(); setEmail(''); }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="flex-1 bg-white/[0.08] border border-white/[0.2] rounded-md px-4 py-3.5 text-white text-[14px] outline-none placeholder:text-white/65 focus:border-[#00B18F] transition-colors"
            data-testid="input-subscription-email"
          />
          <button
            type="submit"
            className="bg-[#00B18F] text-[#0D0D0D] font-space text-[13px] font-bold tracking-[.06em] uppercase px-6 py-3.5 rounded-md hover:bg-[#00C9A2] transition-colors whitespace-nowrap"
            data-testid="button-subscribe"
          >
            SUBSCRIBE →
          </button>
        </form>

        <p className="text-[13px] text-[#B8B4AE]">
          Join 2,000+ subscribers · Freshly roasted to order · Direct trade certified · 4.8/5 rated · Cancel anytime.
        </p>
      </div>
    </section>
  );
}
