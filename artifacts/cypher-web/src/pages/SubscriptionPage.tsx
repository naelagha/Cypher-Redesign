import { useState } from 'react';
import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import ROICalculatorHub from '@/components/sections/ROICalculatorHub';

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
    img: 'https://www.bycypher.com/cdn/shop/files/JL05_Machine_600x.jpg',
    color: '#00B18F',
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
    tagline: 'The Connoisseur\'s Choice',
    retailValue: 'Dhs. 4,999.00',
    img: 'https://www.bycypher.com/cdn/shop/files/JL10_Machine_600x.jpg',
    color: '#C8A96E',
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
  { icon: '☕', title: 'Premium Machine', desc: 'JL05 or JL10 espresso machine — yours for the duration of your subscription.' },
  { icon: '🫘', title: 'Fresh Specialty Beans', desc: 'Freshly roasted single origins and blends from Cypher\'s rotating menu, shipped monthly.' },
  { icon: '🔧', title: 'Full Maintenance', desc: 'Machine servicing, descaling kits, and technical support included — zero hidden costs.' },
  { icon: '🔄', title: 'Flexible & Cancel Anytime', desc: 'Switch plans, pause, or cancel with 30-day notice. No lock-in contracts.' },
];

const FAQ = [
  {
    q: 'Do I keep the machine?',
    a: 'The machine is loaned for the duration of your active subscription. If you cancel, Cypher arranges a convenient pickup.',
  },
  {
    q: 'Can I choose my coffee?',
    a: 'Yes — each month you can select from Cypher\'s full catalog of single origins, blends, and capsules. Your roaster, your rules.',
  },
  {
    q: 'What if the machine breaks?',
    a: 'Full servicing is included. Contact us and we\'ll repair or replace your machine within 48 hours, guaranteed.',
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
    <div className="border border-white/[0.08] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left"
      >
        <span className="font-space text-[14px] font-semibold text-white tracking-[.02em]">{q}</span>
        <span className={`text-[#00B18F] text-[20px] font-light transition-transform duration-200 ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="font-sans text-[14px] text-[#B8B4AE] leading-[1.7]">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function SubscriptionPage() {
  const [emailCta, setEmailCta] = useState('');

  return (
    <div className="min-h-screen bg-[#0D0D0D] overflow-x-hidden">
      <AnnouncementBar />
      <SiteHeader />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative py-28 px-6 md:px-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,177,143,0.18) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #00B18F30, transparent)' }}
        />
        <div className="max-w-[900px] mx-auto text-center relative z-10">
          <p className="font-space text-[12px] font-bold tracking-[.16em] uppercase text-[#00B18F] mb-6">
            Subscription &amp; Machines
          </p>
          <h1 className="font-serif text-[52px] md:text-[72px] font-extrabold text-white leading-[1.05] mb-6">
            Your café,<br />
            <em className="text-[#C8A96E] italic">delivered.</em>
          </h1>
          <p className="font-sans text-[18px] text-[#C8C4BE] leading-[1.7] max-w-[600px] mx-auto mb-10">
            One subscription. A world-class espresso machine included. Freshly roasted specialty beans every month. No café queues. No capsule waste. Just perfect coffee, every single day.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <a
              href="https://www.bycypher.com/collections/machines-coffee-subscription"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00B18F] hover:bg-[#00C9A2] text-[#0D0D0D] font-space text-[13px] font-bold tracking-[.08em] uppercase px-8 py-4 rounded-xl transition-colors"
            >
              Get Started →
            </a>
            <a
              href="#plans"
              className="border border-white/25 text-white hover:border-[#00B18F] hover:text-[#00B18F] font-space text-[13px] font-semibold tracking-[.06em] uppercase px-8 py-4 rounded-xl transition-colors"
            >
              Compare Plans
            </a>
          </div>

          {/* Social proof strip */}
          <div className="flex items-center justify-center gap-8 mt-14 flex-wrap">
            {[
              { num: '2,000+', label: 'Active Subscribers' },
              { num: 'Dhs. 0.00', label: 'Maintenance Fees' },
              { num: '48 hrs', label: 'Machine Replacement' },
              { num: '4.8 / 5', label: 'Verified Rating' },
            ].map(({ num, label }) => (
              <div key={label} className="text-center">
                <div className="font-serif text-[28px] font-semibold text-[#00B18F] leading-none">{num}</div>
                <div className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#B8B4AE] mt-1.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's Included ──────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <p className="font-space text-[12px] font-bold tracking-[.14em] uppercase text-[#00B18F] mb-3">
              Everything included
            </p>
            <h2 className="font-serif text-[40px] md:text-[52px] font-bold text-white">
              One flat monthly price
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INCLUDES.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-4 hover:border-[#00B18F]/30 transition-colors"
              >
                <span className="text-[36px]">{icon}</span>
                <div>
                  <h3 className="font-space text-[13px] font-bold tracking-[.04em] uppercase text-white mb-2">{title}</h3>
                  <p className="font-sans text-[14px] text-[#B8B4AE] leading-[1.7]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plan Comparison ──────────────────────────────────────────── */}
      <section id="plans" className="py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-14">
            <p className="font-space text-[12px] font-bold tracking-[.14em] uppercase text-[#00B18F] mb-3">
              Pricing
            </p>
            <h2 className="font-serif text-[40px] md:text-[52px] font-bold text-white leading-tight mb-4">
              Choose your <em className="text-[#C8A96E] italic">plan</em>
            </h2>
            <p className="font-sans text-[16px] text-[#B8B4AE] max-w-[480px] mx-auto leading-[1.7]">
              Every plan includes your machine, fresh beans, and full maintenance. Pick the tier that fits your daily cup count.
            </p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left pb-5 pr-6 font-space text-[12px] font-bold tracking-[.1em] uppercase text-[#B8B4AE] w-[180px]">Plan</th>
                  {['1 kg / mo', '2 kg / mo', '3 kg / mo'].map((tier, i) => (
                    <th key={tier} className="pb-5 px-4 text-center">
                      <div className={`inline-flex flex-col items-center gap-1 ${i === 1 ? 'relative' : ''}`}>
                        {i === 1 && (
                          <span className="bg-[#00B18F] text-[#0D0D0D] font-space text-[11px] font-bold tracking-[.08em] uppercase px-2.5 py-0.5 rounded-full mb-1">
                            Most Popular
                          </span>
                        )}
                        <span className="font-space text-[13px] font-semibold text-white tracking-[.04em]">{tier}</span>
                        <span className="font-space text-[12px] text-[#B8B4AE]">≈ {i === 0 ? '~2' : i === 1 ? '~4' : '~6'} cups/day</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLANS.map((plan, pi) => (
                  <tr
                    key={plan.machine}
                    className={`border-t ${pi === 0 ? 'border-white/[0.06]' : 'border-white/[0.04]'}`}
                  >
                    <td className="py-5 pr-6">
                      <div className="font-space text-[15px] font-bold text-white">{plan.machine}</div>
                      <div className="font-sans text-[13px] text-[#B8B4AE] mt-0.5">
                        {plan.machine === 'JL05' ? 'Retail Dhs. 2,899.00' : 'Retail Dhs. 4,999.00'}
                      </div>
                    </td>
                    {plan.tiers.map((tier, ti) => (
                      <td key={tier.label} className="py-5 px-4 text-center">
                        <div
                          className={`inline-flex flex-col items-center gap-3 rounded-2xl px-5 py-4 w-full max-w-[175px] border transition-all ${
                            ti === 1
                              ? 'bg-[#00B18F]/10 border-[#00B18F]/40'
                              : 'bg-white/[0.03] border-white/[0.07] hover:border-white/20'
                          }`}
                        >
                          <span className={`font-serif text-[22px] font-bold leading-none tabular-nums ${ti === 1 ? 'text-[#00B18F]' : 'text-white'}`}>
                            Dhs. {tier.price.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                          <span className="font-space text-[12px] text-[#B8B4AE]">per month</span>
                          <a
                            href="https://www.bycypher.com/collections/machines-coffee-subscription"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`font-space text-[12px] font-bold tracking-[.06em] uppercase px-4 py-2 rounded-lg transition-colors w-full text-center ${
                              ti === 1
                                ? 'bg-[#00B18F] text-[#0D0D0D] hover:bg-[#00C9A2]'
                                : 'border border-white/20 text-[#D4D0C8] hover:border-[#00B18F] hover:text-[#00B18F]'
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

          <p className="font-space text-[12px] text-[#B8B4AE] text-center mt-8">
            All plans include the machine, freshly roasted specialty beans, and full maintenance. Minimum 1 month. Cancel with 30-day notice.
          </p>
        </div>
      </section>

      {/* ── Machine Specs ────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <p className="font-space text-[12px] font-bold tracking-[.14em] uppercase text-[#00B18F] mb-3">
              The Machines
            </p>
            <h2 className="font-serif text-[40px] md:text-[52px] font-bold text-white leading-tight">
              JL05 vs <em className="text-[#C8A96E] italic">JL10</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MACHINE_SPECS.map(machine => (
              <div
                key={machine.key}
                className="bg-white/[0.03] border rounded-3xl overflow-hidden transition-all hover:border-opacity-60"
                style={{ borderColor: `${machine.color}30` }}
              >
                {/* Machine image placeholder */}
                <div
                  className="h-[220px] flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${machine.color}08 0%, #0D0D0D 100%)`,
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{
                      background: `radial-gradient(ellipse 60% 80% at 50% 50%, ${machine.color} 0%, transparent 70%)`,
                    }}
                  />
                  <div className="relative z-10 text-center">
                    <div className="font-serif text-[80px] font-semibold leading-none opacity-10 text-white select-none">
                      {machine.key}
                    </div>
                    <div
                      className="font-space text-[12px] font-bold tracking-[.14em] uppercase mt-2"
                      style={{ color: machine.color }}
                    >
                      {machine.key} Espresso Machine
                    </div>
                    <div className="font-sans text-[13px] text-[#B8B4AE] mt-1">Retail value {machine.retailValue}</div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="mb-6">
                    <h3 className="font-serif text-[28px] font-semibold text-white mb-1">{machine.key}</h3>
                    <p className="font-space text-[12px] font-semibold tracking-[.06em] uppercase" style={{ color: machine.color }}>
                      {machine.tagline}
                    </p>
                  </div>

                  {/* Spec table */}
                  <div className="flex flex-col gap-2.5 mb-7">
                    {machine.specs.map(({ label, value }) => (
                      <div key={label} className="flex items-start justify-between gap-4 py-2 border-b border-white/[0.05]">
                        <span className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#B8B4AE] shrink-0">{label}</span>
                        <span className="font-sans text-[13px] text-[#E0DDD8] text-right">{value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bullet highlights */}
                  <div className="flex flex-col gap-2 mb-7">
                    {machine.bullets.map(b => (
                      <div key={b} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: machine.color }} />
                        <span className="font-sans text-[14px] text-[#C4C0BA]">{b}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://www.bycypher.com/collections/machines-coffee-subscription"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center font-space text-[12px] font-bold tracking-[.08em] uppercase py-3.5 rounded-xl transition-colors border"
                    style={{
                      color: machine.color,
                      borderColor: `${machine.color}60`,
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = `${machine.color}15`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
                    }}
                  >
                    Subscribe with {machine.key} →
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison footnote */}
          <div className="mt-8 bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 text-center">
            <p className="font-sans text-[14px] text-[#B8B4AE] leading-[1.7]">
              Not sure which machine is right for you?{' '}
              <a href="https://www.bycypher.com" target="_blank" rel="noopener noreferrer" className="text-[#00B18F] hover:underline font-semibold">
                Take the Coffee Quiz →
              </a>
              {' '}We'll match you with the perfect setup based on your daily habits and taste preferences.
            </p>
          </div>
        </div>
      </section>

      {/* ── ROI Hub ──────────────────────────────────────────────────── */}
      <ROICalculatorHub />

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-[720px] mx-auto">
          <div className="text-center mb-12">
            <p className="font-space text-[12px] font-bold tracking-[.14em] uppercase text-[#00B18F] mb-3">FAQ</p>
            <h2 className="font-serif text-[40px] font-bold text-white">Questions answered</h2>
          </div>
          <div className="flex flex-col gap-3">
            {FAQ.map(item => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section
        className="py-24 px-6 md:px-12"
        style={{ background: 'linear-gradient(135deg, #0D0D0D 0%, #0f2520 100%)' }}
      >
        <div className="max-w-[700px] mx-auto text-center">
          <p className="font-space text-[12px] font-bold tracking-[.14em] uppercase text-[#00B18F] mb-4">
            Ready to start?
          </p>
          <h2 className="font-serif text-[44px] md:text-[56px] font-bold text-white leading-tight mb-4">
            Your first cup is<br />
            <em className="text-[#C8A96E] italic">waiting.</em>
          </h2>
          <p className="font-sans text-[16px] text-[#C8C4BE] leading-[1.7] mb-10">
            Join 2,000+ subscribers who've swapped the café queue for world-class espresso at home — machine included, beans monthly, cancel anytime.
          </p>

          <form
            className="flex gap-3 max-w-[480px] mx-auto mb-6"
            onSubmit={e => { e.preventDefault(); setEmailCta(''); }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={emailCta}
              onChange={e => setEmailCta(e.target.value)}
              className="flex-1 bg-white/[0.08] border border-white/[0.2] rounded-md px-4 py-3.5 text-white text-[14px] outline-none placeholder:text-white/65 focus:border-[#00B18F] transition-colors"
            />
            <button
              type="submit"
              className="bg-[#00B18F] text-[#0D0D0D] font-space text-[13px] font-bold tracking-[.06em] uppercase px-6 py-3.5 rounded-md hover:bg-[#00C9A2] transition-colors whitespace-nowrap"
            >
              SUBSCRIBE →
            </button>
          </form>

          <p className="font-space text-[13px] text-[#B8B4AE]">No spam, ever. Cancel anytime.</p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
