import { useState } from 'react';
import { Coffee, Package, Wrench, RefreshCw, ArrowRight, Plus } from 'lucide-react';
import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import ROICalculatorHub from '@/components/sections/ROICalculatorHub';
import { StampTag } from '@/components/RoasterStamp';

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
    <div className="border border-white/10 rounded-[10px] overflow-hidden bg-[#1B1815]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-[15px] font-semibold text-[#FAF8F4]">{q}</span>
        <Plus
          size={18}
          strokeWidth={1.75}
          className={`text-[#A8A196] transition-transform duration-200 ${open ? 'rotate-45 text-[#00B18F]' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-[14px] text-[#CFC8BE] leading-[1.7]">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function SubscriptionPage() {
  const [emailCta, setEmailCta] = useState('');

  return (
    <div className="min-h-screen bg-[#141210] overflow-x-hidden">
      <AnnouncementBar />
      <SiteHeader />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 border-b border-white/10">
        <div className="max-w-[860px] mx-auto text-center">
          <p className="text-[14px] font-medium text-[#A8A196] mb-4">
            Subscription &amp; espresso machines
          </p>
          <h1 className="font-display text-[48px] md:text-[68px] font-extrabold text-[#FAF8F4] leading-[1.03] mb-6">
            Your café, delivered.
          </h1>
          <p className="text-[17px] text-[#CFC8BE] leading-[1.7] max-w-[600px] mx-auto mb-10">
            One subscription. A world-class espresso machine included. Freshly roasted specialty beans every month. No café queues. No capsule waste.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <a
              href="https://www.bycypher.com/collections/machines-coffee-subscription"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#00B18F] hover:bg-[#00C9A2] text-[#141210] text-[14px] font-semibold px-7 py-3.5 rounded-[8px] transition-colors"
            >
              <span>Get started</span>
              <ArrowRight size={16} strokeWidth={1.75} />
            </a>
            <a
              href="#plans"
              className="border border-white/25 text-[#FAF8F4] hover:border-white/60 text-[14px] font-semibold px-7 py-3.5 rounded-[8px] transition-colors"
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
                <div className="font-display text-[26px] font-extrabold text-[#FAF8F4] leading-none tabular-nums">
                  {num}
                </div>
                <div className="text-[12.5px] text-[#A8A196] mt-1.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's Included ──────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#1A1714] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-12">
            <p className="text-[14px] font-medium text-[#A8A196] mb-2">
              Everything included
            </p>
            <h2 className="font-display text-[36px] md:text-[46px] font-extrabold text-[#FAF8F4]">
              One flat monthly price
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INCLUDES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#141210] border border-white/10 rounded-[12px] p-6 flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-[8px] border border-white/15 bg-white/[0.04] flex items-center justify-center">
                  <Icon size={18} strokeWidth={1.75} className="text-[#FAF8F4]" />
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-bold text-[#FAF8F4] mb-1.5">
                    {title}
                  </h3>
                  <p className="text-[14px] text-[#B8B2A8] leading-[1.65]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plan Comparison ──────────────────────────────────────────── */}
      <section id="plans" className="py-20 px-6 md:px-12 border-b border-white/10">
        <div className="max-w-[1000px] mx-auto">
          <div className="mb-12">
            <p className="text-[14px] font-medium text-[#A8A196] mb-2">Pricing</p>
            <h2 className="font-display text-[36px] md:text-[46px] font-extrabold text-[#FAF8F4] leading-tight mb-3">
              Choose your plan
            </h2>
            <p className="text-[15px] text-[#B8B2A8] max-w-[480px] leading-[1.65]">
              Every plan includes your machine, fresh beans, and full maintenance. Pick the tier that fits your daily cup count.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left pb-5 pr-6 text-[13px] font-semibold text-[#A8A196] w-[180px]">
                    Plan
                  </th>
                  {['1 kg / mo', '2 kg / mo', '3 kg / mo'].map((tier, i) => (
                    <th key={tier} className="pb-5 px-4 text-center">
                      <div className="inline-flex flex-col items-center gap-1.5">
                        {i === 1 && <StampTag tone="accent">Most popular</StampTag>}
                        <span className="text-[14px] font-semibold text-[#FAF8F4]">{tier}</span>
                        <span className="font-stamp text-[11px] text-[#A8A196]">
                          ≈ {i === 0 ? '~2' : i === 1 ? '~4' : '~6'} cups/day
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLANS.map(plan => (
                  <tr key={plan.machine} className="border-t border-white/10">
                    <td className="py-5 pr-6">
                      <div className="font-display text-[17px] font-bold text-[#FAF8F4]">{plan.machine}</div>
                      <div className="font-stamp text-[11.5px] text-[#A8A196] mt-0.5">
                        {plan.machine === 'JL05' ? 'Retail Dhs. 2,899.00' : 'Retail Dhs. 4,999.00'}
                      </div>
                    </td>
                    {plan.tiers.map((tier, ti) => (
                      <td key={tier.label} className="py-5 px-4 text-center">
                        <div
                          className={`inline-flex flex-col items-center gap-3 rounded-[10px] px-5 py-4 w-full max-w-[180px] border ${
                            ti === 1
                              ? 'bg-[#00B18F]/10 border-[#00B18F]/45'
                              : 'bg-[#1B1815] border-white/10'
                          }`}
                        >
                          <span className={`font-display text-[20px] font-extrabold leading-none tabular-nums ${ti === 1 ? 'text-[#00B18F]' : 'text-[#FAF8F4]'}`}>
                            Dhs. {tier.price.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                          <span className="text-[12px] text-[#A8A196]">per month</span>
                          <a
                            href="https://www.bycypher.com/collections/machines-coffee-subscription"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-[12.5px] font-semibold px-4 py-2 rounded-[6px] transition-colors w-full text-center ${
                              ti === 1
                                ? 'bg-[#00B18F] text-[#141210] hover:bg-[#00C9A2]'
                                : 'border border-white/20 text-[#EFE9DF] hover:border-white/50'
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

          <p className="text-[12.5px] text-[#A8A196] text-center mt-8">
            All plans include the machine, freshly roasted specialty beans, and full maintenance. Minimum 1 month. Cancel with 30-day notice.
          </p>
        </div>
      </section>

      {/* ── Machine Specs ────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#1A1714] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-12">
            <p className="text-[14px] font-medium text-[#A8A196] mb-2">The machines</p>
            <h2 className="font-display text-[36px] md:text-[46px] font-extrabold text-[#FAF8F4] leading-tight">
              JL05 vs JL10
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {MACHINE_SPECS.map(machine => (
              <div
                key={machine.key}
                className="bg-[#141210] border border-white/12 rounded-[12px] overflow-hidden"
              >
                <div className="h-[180px] bg-[#1F1C18] border-b border-white/10 flex flex-col items-center justify-center text-center px-6">
                  <div className="font-display text-[56px] font-extrabold leading-none text-[#FAF8F4]">
                    {machine.key}
                  </div>
                  <div className="font-stamp text-[11px] uppercase tracking-[.06em] text-[#A8A196] mt-2">
                    Espresso machine · Retail {machine.retailValue}
                  </div>
                </div>

                <div className="p-7">
                  <div className="mb-6">
                    <h3 className="font-display text-[24px] font-bold text-[#FAF8F4] mb-1">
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
                        className="flex items-start justify-between gap-4 py-2 border-b border-white/8"
                      >
                        <span className="font-stamp text-[11.5px] text-[#A8A196] shrink-0">
                          {label}
                        </span>
                        <span className="text-[13.5px] text-[#EFE9DF] text-right">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2 mb-7">
                    {machine.bullets.map(b => (
                      <div key={b} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-[1px] bg-[#00B18F] shrink-0" />
                        <span className="text-[14px] text-[#CFC8BE]">{b}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://www.bycypher.com/collections/machines-coffee-subscription"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center text-[13px] font-semibold py-3.5 rounded-[8px] transition-colors bg-[#FAF8F4] text-[#141210] hover:bg-[#EFE9DF]"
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
      <section className="py-20 px-6 md:px-12 bg-[#1A1714] border-t border-white/10">
        <div className="max-w-[720px] mx-auto">
          <div className="mb-10">
            <p className="text-[14px] font-medium text-[#A8A196] mb-2">FAQ</p>
            <h2 className="font-display text-[36px] font-extrabold text-[#FAF8F4]">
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
      <section className="py-20 px-6 md:px-12 bg-[#141210] border-t border-white/10">
        <div className="max-w-[680px] mx-auto text-center">
          <p className="text-[14px] font-medium text-[#A8A196] mb-3">Ready to start?</p>
          <h2 className="font-display text-[40px] md:text-[52px] font-extrabold text-[#FAF8F4] leading-[1.06] mb-4">
            Your first cup is waiting.
          </h2>
          <p className="text-[16px] text-[#CFC8BE] leading-[1.65] mb-9">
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
              className="flex-1 bg-white/[0.06] border border-white/20 rounded-[8px] px-4 py-3.5 text-[#FAF8F4] text-[14px] outline-none placeholder:text-white/55 focus:border-[#00B18F] transition-colors"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#00B18F] text-[#141210] text-[13px] font-semibold px-6 py-3.5 rounded-[8px] hover:bg-[#00C9A2] transition-colors whitespace-nowrap"
            >
              <span>Subscribe</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </form>

          <p className="text-[13px] text-[#A8A196]">
            Freshly roasted to order · 48-hour replacement guarantee · Cancel anytime.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
