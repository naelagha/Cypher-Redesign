import { useState } from 'react';
import { Coffee, Package, Wrench, RefreshCw, ArrowRight, Plus } from 'lucide-react';
import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import ROICalculatorHub from '@/components/sections/ROICalculatorHub';
import { ArabicKicker, StampTag } from '@/components/RoasterStamp';

const PLANS = [
  {
    machine: 'JL05',
    tiers: [
      { label: '1 kg / mo', price: 506, popular: false },
      { label: '2 kg / mo', price: 786, popular: true },
      { label: '3 kg / mo', price: 1066, popular: false },
    ],
  },
  {
    machine: 'JL10',
    tiers: [
      { label: '1 kg / mo', price: 681, popular: false },
      { label: '2 kg / mo', price: 961, popular: false },
      { label: '3 kg / mo', price: 1241, popular: false },
    ],
  },
];

const MACHINE_SPECS = [
  {
    key: 'JL05',
    tagline: 'The Everyday Specialist',
    retailValue: 'Dhs. 2,899.00',
    specs: [
      { label: 'Boiler', value: 'Thermoblock · 1400 W' },
      { label: 'Pressure', value: '15 bar pump' },
      { label: 'Steam wand', value: 'Manual Panarello' },
      { label: 'Grinder', value: 'Integrated burr grinder' },
      { label: 'Capacity', value: '1.5 L water tank' },
      { label: 'Best for', value: 'Espresso, cappuccino, flat white' },
      { label: 'Footprint', value: 'Compact — fits any counter' },
    ],
    bullets: [
      'Café-quality espresso at home',
      'Automatic milk frothing',
      'Programmable cup sizes',
      'Easy-clean removable parts',
    ],
  },
  {
    key: 'JL10',
    tagline: "The Connoisseur's Choice",
    retailValue: 'Dhs. 4,999.00',
    specs: [
      { label: 'Boiler', value: 'Dual boiler · 1600 W' },
      { label: 'Pressure', value: '19 bar professional pump' },
      { label: 'Steam wand', value: 'Pro-steam articulating arm' },
      { label: 'Grinder', value: 'Commercial-grade burr grinder' },
      { label: 'Capacity', value: '2.0 L water tank' },
      { label: 'Best for', value: 'Espresso, latte art, cold brew' },
      { label: 'Footprint', value: 'Full-width — statement piece' },
    ],
    bullets: [
      'Simultaneous brew + steam',
      'Precision temperature control (PID)',
      'Barista-level pressure profiling',
      'Smart display with presets',
    ],
  },
];

const INCLUDES = [
  { icon: Coffee, title: 'Premium machine', desc: 'JL05 or JL10 espresso machine — yours for the duration of your subscription.' },
  { icon: Package, title: 'Fresh specialty beans', desc: "Freshly roasted single origins and blends from Cypher's rotating menu, shipped monthly." },
  { icon: Wrench, title: 'Full maintenance', desc: 'Machine servicing, descaling kits, and technical support included — zero hidden costs.' },
  { icon: RefreshCw, title: 'Flexible & cancel anytime', desc: 'Switch plans, pause, or cancel with 30-day notice. No lock-in contracts.' },
];

const FAQ = [
  {
    q: 'Do I keep the machine?',
    a: 'The machine is loaned for the duration of your active subscription. If you cancel, Cypher arranges a convenient pickup.',
  },
  {
    q: 'Can I choose my coffee?',
    a: "Yes — each month you can select from Cypher's full catalog of single origins, blends, and capsules. Your roaster, your rules.",
  },
  {
    q: 'What if the machine breaks?',
    a: "Full servicing is included. Contact us and we'll repair or replace your machine within 48 hours, guaranteed.",
  },
  {
    q: 'How is the coffee delivered?',
    a: 'Fresh-roasted beans are shipped within 48 hours of roasting, delivered right to your door anywhere in the UAE.',
  },
  {
    q: 'Can I upgrade or downgrade my plan?',
    a: 'Absolutely. Upgrade or downgrade your kg tier or machine at any time — changes take effect on your next billing cycle.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/12 rounded-[4px] overflow-hidden bg-[#202223]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-[15px] font-semibold text-[#FBF5EA]">{q}</span>
        <Plus
          size={18}
          strokeWidth={1.75}
          className={`text-[#FBF5EA]/60 transition-transform duration-200 ${open ? 'rotate-45 text-[#00B18F]' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-[14px] text-[#FBF5EA]/80 leading-[1.7]">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function SubscriptionPage() {
  const [emailCta, setEmailCta] = useState('');

  return (
    <div className="cypher-subscription min-h-screen bg-[#202223] overflow-x-hidden">
      <AnnouncementBar />
      <SiteHeader />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-[#334FB4] border-b border-white/10">
        <div className="max-w-[860px] mx-auto text-center">
          <ArabicKicker ar="الاشتراك الشهري" en="Subscription & espresso machines" onColorBlock align="center" />
          <h1 className="font-display text-[48px] md:text-[68px] text-[#FBF5EA] uppercase leading-[1.02] mb-6">
            Your café, delivered.
          </h1>
          <p className="text-[17px] text-white/85 leading-[1.7] max-w-[600px] mx-auto mb-10">
            One subscription. A world-class espresso machine included. Freshly roasted specialty beans every month. No café queues. No capsule waste.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <a
              href="https://www.bycypher.com/collections/machines-coffee-subscription"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#00B18F] hover:bg-[#00B18F]/90 text-black text-[14px] font-semibold px-7 py-3.5 rounded-[4px] transition-colors"
            >
              <span>Get started</span>
              <ArrowRight size={16} strokeWidth={1.75} />
            </a>
            <a
              href="#plans"
              className="border border-white/35 text-white hover:border-white text-[14px] font-semibold px-7 py-3.5 rounded-[4px] transition-colors"
            >
              Compare plans
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14 pt-10 border-t border-white/10">
            {[
              { num: '2,000+', label: 'Active subscribers' },
              { num: 'Dhs. 0.00', label: 'Maintenance fees' },
              { num: '48 hrs', label: 'Machine replacement' },
              { num: '4.8 / 5', label: 'Verified rating' },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <div className="font-display text-[26px] text-[#FBF5EA] leading-none tabular-nums">
                  {num}
                </div>
                <div className="text-[12.5px] text-white/70 mt-1.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's Included ──────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#202223] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-12">
            <ArabicKicker ar="الاشتراك الشهري" en="Everything included" dark />
            <h2 className="font-display text-[36px] md:text-[46px] text-[#FBF5EA] uppercase">
              One flat monthly price
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INCLUDES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-black/15 border border-white/12 rounded-[4px] p-6 flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-[4px] border border-white/15 bg-white/[0.04] flex items-center justify-center">
                  <Icon size={18} strokeWidth={1.75} className="text-[#00B18F]" />
                </div>
                <div>
                  <h3 className="font-display text-[17px] text-[#FBF5EA] uppercase mb-1.5">
                    {title}
                  </h3>
                  <p className="text-[14px] text-[#FBF5EA]/70 leading-[1.65]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plan Comparison ──────────────────────────────────────────── */}
      <section id="plans" className="py-20 px-6 md:px-12 bg-[#F4EBDB] border-b border-black/12">
        <div className="max-w-[1000px] mx-auto">
          <div className="mb-12">
            <ArabicKicker ar="الاشتراك الشهري" en="Pricing" />
            <h2 className="font-display text-[36px] md:text-[46px] text-black uppercase leading-tight mb-3">
              Choose your plan
            </h2>
            <p className="text-[15px] text-[#45494B] max-w-[480px] leading-[1.65]">
              Every plan includes your machine, fresh beans, and full maintenance. Pick the tier that fits your daily cup count.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left pb-5 pr-6 text-[13px] font-semibold text-[#45494B] w-[180px]">
                    Plan
                  </th>
                  {['1 kg / mo', '2 kg / mo', '3 kg / mo'].map((tier, i) => (
                    <th key={tier} className="pb-5 px-4 text-center">
                      <div className="inline-flex flex-col items-center gap-1.5">
                        {i === 1 && <StampTag tone="gold">Most popular</StampTag>}
                        <span className="text-[14px] font-semibold text-black">{tier}</span>
                        <span className="font-stamp text-[11px] text-[#868785]">
                          ≈ {i === 0 ? '~2' : i === 1 ? '~4' : '~6'} cups/day
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLANS.map(plan => (
                  <tr key={plan.machine} className="border-t border-black/12">
                    <td className="py-5 pr-6">
                      <div className="font-display text-[17px] text-black uppercase">{plan.machine}</div>
                      <div className="font-stamp text-[11.5px] text-[#868785] mt-0.5">
                        {plan.machine === 'JL05' ? 'Retail Dhs. 2,899.00' : 'Retail Dhs. 4,999.00'}
                      </div>
                    </td>
                    {plan.tiers.map((tier, ti) => (
                      <td key={tier.label} className="py-5 px-4 text-center">
                        <div
                          className={`inline-flex flex-col items-center gap-3 rounded-[4px] px-5 py-4 w-full max-w-[180px] border ${
                            ti === 1
                              ? 'bg-[#00B18F]/15 border-[#00B18F]/55'
                              : 'bg-[#FBF5EA] border-black/12'
                          }`}
                        >
                          <span className={`font-display text-[20px] leading-none tabular-nums ${ti === 1 ? 'text-black' : 'text-black'}`}>
                            Dhs. {tier.price.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                          <span className="text-[12px] text-[#45494B]">per month</span>
                          <a
                            href="https://www.bycypher.com/collections/machines-coffee-subscription"
                            target="_blank"
                            rel="noopener noreferrer"
                              className={`text-[12.5px] font-semibold px-4 py-2 rounded-[4px] transition-colors w-full text-center ${
                              ti === 1
                                ? 'bg-[#00B18F] text-black hover:bg-[#00B18F]/90'
                                : 'border border-black/20 text-black hover:border-black/50'
                            }`}
                          >
                            Select
                          </a>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[12.5px] text-[#45494B] text-center mt-8">
            All plans include the machine, freshly roasted specialty beans, and full maintenance. Minimum 1 month. Cancel with 30-day notice.
          </p>
        </div>
      </section>

      {/* ── Machine Specs ────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#202223] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-12">
            <ArabicKicker ar="كبسولات ومكائن" en="The machines" dark />
            <h2 className="font-display text-[36px] md:text-[46px] text-[#FBF5EA] uppercase leading-tight">
              JL05 vs JL10
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {MACHINE_SPECS.map(machine => (
              <div
                key={machine.key}
                className="bg-[#202223] border border-white/12 rounded-[4px] overflow-hidden"
              >
                <div className="h-[180px] bg-[#334FB4] border-b border-white/10 flex flex-col items-center justify-center text-center px-6">
                  <div className="font-display text-[56px] leading-none text-white uppercase">
                    {machine.key}
                  </div>
                  <div className="font-stamp text-[11px] uppercase tracking-[.06em] text-white/75 mt-2">
                    Espresso machine · Retail {machine.retailValue}
                  </div>
                </div>

                  <div className="p-7">
                  <div className="mb-6">
                    <h3 className="font-display text-[24px] text-[#FBF5EA] uppercase mb-1">
                      {machine.key}
                    </h3>
                    <p className="text-[13px] font-medium text-[#00B18F]">
                      {machine.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 mb-6">
                    {machine.specs.map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex items-start justify-between gap-4 py-2 border-b border-white/12"
                      >
                        <span className="font-stamp text-[11.5px] text-[#FBF5EA]/60 shrink-0">
                          {label}
                        </span>
                        <span className="text-[13.5px] text-[#FBF5EA]/85 text-right">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2 mb-7">
                    {machine.bullets.map(b => (
                      <div key={b} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-[1px] bg-[#F6B50B] shrink-0" />
                        <span className="text-[14px] text-[#FBF5EA]/80">{b}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://www.bycypher.com/collections/machines-coffee-subscription"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center text-[13px] font-semibold py-3.5 rounded-[4px] transition-colors bg-[#00B18F] text-black hover:bg-[#00B18F]/90"
                  >
                    Subscribe with {machine.key}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROI Hub ──────────────────────────────────────────────────── */}
      <ROICalculatorHub />

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#202223] border-t border-white/10">
        <div className="max-w-[720px] mx-auto">
          <div className="mb-10">
            <h2 className="font-display text-[36px] text-[#FBF5EA] uppercase">
              Questions answered
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {FAQ.map(item => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#334FB4] border-t border-white/10">
        <div className="max-w-[680px] mx-auto text-center">
          <ArabicKicker ar="الاشتراك الشهري" en="Ready to start?" onColorBlock align="center" />
          <h2 className="font-display text-[40px] md:text-[52px] text-[#FBF5EA] uppercase leading-[1.02] mb-4">
            Your first cup is waiting.
          </h2>
          <p className="text-[16px] text-white/85 leading-[1.65] mb-9">
            Join 2,000+ subscribers who&apos;ve swapped the café queue for world-class espresso at home — machine included, beans monthly, cancel anytime.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-3 max-w-[480px] mx-auto mb-5"
            onSubmit={e => {
              e.preventDefault();
              setEmailCta('');
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={emailCta}
              onChange={e => setEmailCta(e.target.value)}
              className="flex-1 bg-white/[0.06] border border-white/30 rounded-[4px] px-4 py-3.5 text-white text-[14px] outline-none placeholder:text-white/65 focus:border-[#00B18F] transition-colors"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#00B18F] text-black text-[13px] font-semibold px-6 py-3.5 rounded-[4px] hover:bg-[#00B18F]/90 transition-colors whitespace-nowrap"
            >
              <span>Subscribe</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </form>

          <p className="text-[13px] text-white/70">
            Freshly roasted to order · 48-hour replacement guarantee · Cancel anytime.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
