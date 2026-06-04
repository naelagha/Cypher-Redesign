import { useState, useMemo } from 'react';

const CAFE_ESPRESSO = 18;
const CAFE_CAPPUCCINO = 25;
const CAPSULE_PER_CUP = 3.70;
const BEANS_PER_CUP = 3.25;

const SUBSCRIPTION_PLANS = [
  { id: 'jl05-1kg', label: 'JL05 · 1 kg/mo', price: 506, machine: 'JL05' },
  { id: 'jl05-2kg', label: 'JL05 · 2 kg/mo', price: 786, machine: 'JL05' },
  { id: 'jl05-3kg', label: 'JL05 · 3 kg/mo', price: 1066, machine: 'JL05' },
  { id: 'jl10-1kg', label: 'JL10 · 1 kg/mo', price: 681, machine: 'JL10' },
  { id: 'jl10-2kg', label: 'JL10 · 2 kg/mo', price: 961, machine: 'JL10' },
  { id: 'jl10-3kg', label: 'JL10 · 3 kg/mo', price: 1241, machine: 'JL10' },
];

const METHODS = [
  { id: 'cafe', label: 'Café' },
  { id: 'capsules', label: 'Capsules' },
  { id: 'beans', label: 'Beans at Home' },
];

function costPerCup(method: string, type: 'espresso' | 'cappuccino') {
  if (method === 'cafe') return type === 'espresso' ? CAFE_ESPRESSO : CAFE_CAPPUCCINO;
  if (method === 'capsules') return CAPSULE_PER_CUP;
  return BEANS_PER_CUP;
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  emoji: string;
}

function Slider({ label, value, min, max, onChange, emoji }: SliderProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="font-space text-[13px] font-medium text-[#ccc] tracking-[.03em]">
          {emoji} {label}
        </span>
        <span className="font-serif text-[28px] font-semibold text-white leading-none">
          {value}
          <span className="font-space text-[12px] font-normal text-[#888] ml-1">/day</span>
        </span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="cypher-range w-full"
        />
        <div className="flex justify-between mt-1">
          {Array.from({ length: max - min + 1 }, (_, i) => (
            <span key={i} className={`font-space text-[10px] ${i === value - min ? 'text-[#00B18F]' : 'text-[#444]'}`}>
              {i + min}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  accent?: 'teal' | 'gold' | 'none';
  large?: boolean;
}

function StatCard({ label, value, sub, accent = 'none', large }: StatCardProps) {
  const borderColor =
    accent === 'teal' ? 'border-[#00B18F]/40' :
    accent === 'gold' ? 'border-[#C8A96E]/40' :
    'border-white/10';
  const valueColor =
    accent === 'teal' ? 'text-[#00B18F]' :
    accent === 'gold' ? 'text-[#C8A96E]' :
    'text-white';

  return (
    <div className={`bg-white/[0.04] border ${borderColor} rounded-2xl p-6 flex flex-col gap-2 transition-all duration-300`}>
      <p className="font-space text-[11px] font-semibold tracking-[.1em] uppercase text-[#666]">{label}</p>
      <p className={`font-serif font-semibold leading-none transition-all duration-500 ${large ? 'text-[52px]' : 'text-[36px]'} ${valueColor}`}>
        {value}
      </p>
      {sub && <p className="font-space text-[12px] text-[#555]">{sub}</p>}
    </div>
  );
}

export default function ROICalculatorSection() {
  const [espressos, setEspressos] = useState(2);
  const [cappuccinos, setCappuccinos] = useState(1);
  const [method, setMethod] = useState('cafe');
  const [planId, setPlanId] = useState('jl05-1kg');

  const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId)!;

  const calc = useMemo(() => {
    const cupsPerDay = espressos + cappuccinos;
    const dailyCost =
      espressos * costPerCup(method, 'espresso') +
      cappuccinos * costPerCup(method, 'cappuccino');
    const currentMonthly = dailyCost * 30;
    const subMonthly = plan.price;
    const monthlySavings = currentMonthly - subMonthly;
    const annualSavings = monthlySavings * 12;

    // Break-even: subscription includes a machine worth machinePrice AED.
    // If the subscription costs MORE per month than current habit, the extra
    // monthly spend is effectively "paying for" the machine. Once those
    // extra payments total the machine's retail price, you break even.
    // Formula: breakEvenMonths = machinePrice / extraCostPerMonth
    const machinePrice = plan.machine === 'JL05' ? 2899 : 4999;
    const extraPerMonth = subMonthly - currentMonthly; // positive = sub costs more
    const breakEvenMonths: number | null =
      extraPerMonth > 0 ? Math.ceil(machinePrice / extraPerMonth) : null;

    return { currentMonthly, subMonthly, monthlySavings, annualSavings, cupsPerDay, breakEvenMonths, machinePrice, extraPerMonth };
  }, [espressos, cappuccinos, method, plan]);

  const fmt = (n: number) => `AED ${Math.abs(Math.round(n)).toLocaleString()}`;
  const isPositive = calc.monthlySavings > 0;

  return (
    <section id="roi-calculator" className="py-24 px-6 md:px-12 bg-[#0D0D0D] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00B18F 0%, transparent 70%)' }} />

      <div className="max-w-[1200px] mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-space text-[11px] font-bold tracking-[.14em] uppercase text-[#00B18F] mb-4">
            Your Coffee. Your Savings.
          </p>
          <h2 className="font-serif text-[44px] md:text-[56px] font-semibold text-white leading-tight mb-4">
            Calculate Your <em className="text-[#C8A96E] italic">ROI</em>
          </h2>
          <p className="font-sans text-[16px] text-[#888] max-w-[520px] mx-auto leading-[1.7]">
            See exactly how much you save each month when you ditch the café queue and brew specialty coffee at home.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Left — Controls */}
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8 flex flex-col gap-8">

            {/* Drink sliders */}
            <div className="flex flex-col gap-7">
              <Slider
                label="Espressos"
                value={espressos}
                min={0}
                max={5}
                onChange={setEspressos}
                emoji="☕"
              />
              <Slider
                label="Cappuccinos / Lattes"
                value={cappuccinos}
                min={0}
                max={5}
                onChange={setCappuccinos}
                emoji="🥛"
              />
            </div>

            <div className="border-t border-white/[0.06]" />

            {/* Current method */}
            <div>
              <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#666] mb-3">
                I currently get my coffee from
              </p>
              <div className="flex gap-2 flex-wrap">
                {METHODS.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={`font-space text-[12px] font-semibold tracking-[.05em] uppercase px-4 py-2.5 rounded-full border transition-all ${
                      method === m.id
                        ? 'bg-[#00B18F] border-[#00B18F] text-white'
                        : 'border-white/[0.12] text-[#888] hover:border-[#00B18F]/50 hover:text-[#00B18F]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              {/* Cost hint */}
              <p className="font-space text-[11px] text-[#555] mt-2.5">
                {method === 'cafe' && `Espresso AED ${CAFE_ESPRESSO} · Cappuccino AED ${CAFE_CAPPUCCINO} per cup`}
                {method === 'capsules' && `AED 3.70 per capsule (AED 37 box of 10)`}
                {method === 'beans' && `AED 3.25 per cup (AED 65 / 250g · ~20 shots)`}
              </p>
            </div>

            <div className="border-t border-white/[0.06]" />

            {/* Subscription plan selector */}
            <div>
              <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#666] mb-3">
                Cypher subscription plan
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUBSCRIPTION_PLANS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setPlanId(p.id)}
                    className={`font-space text-[11px] font-semibold tracking-[.04em] px-3 py-3 rounded-xl border transition-all text-left ${
                      planId === p.id
                        ? 'bg-[#00B18F]/10 border-[#00B18F] text-white'
                        : 'border-white/[0.1] text-[#777] hover:border-white/20'
                    }`}
                  >
                    <div className={`text-[10px] font-bold tracking-[.08em] uppercase mb-0.5 ${planId === p.id ? 'text-[#00B18F]' : 'text-[#555]'}`}>
                      {p.machine}
                    </div>
                    <div>{p.label.split('·')[1].trim()}</div>
                    <div className={`text-[13px] mt-0.5 ${planId === p.id ? 'text-white' : 'text-[#999]'}`}>
                      AED {p.price.toLocaleString()}/mo
                    </div>
                  </button>
                ))}
              </div>
              <p className="font-space text-[11px] text-[#555] mt-2">
                Machine + fresh specialty coffee included monthly
              </p>
            </div>
          </div>

          {/* Right — Output */}
          <div className="flex flex-col gap-4">

            {/* Hero savings number */}
            <div className={`rounded-3xl p-8 relative overflow-hidden transition-all duration-300 ${
              isPositive
                ? 'bg-gradient-to-br from-[#C8A96E]/10 to-[#C8A96E]/5 border border-[#C8A96E]/30'
                : 'bg-white/[0.04] border border-white/10'
            }`}>
              {isPositive && (
                <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full opacity-10 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse, #C8A96E 0%, transparent 70%)' }} />
              )}
              <p className="font-space text-[11px] font-bold tracking-[.12em] uppercase text-[#C8A96E] mb-2">
                {isPositive ? '12-Month Savings' : '12-Month Difference'}
              </p>
              <p className={`font-serif font-semibold leading-none transition-all duration-500 text-[64px] ${isPositive ? 'text-[#C8A96E]' : 'text-[#888]'}`}>
                {isPositive ? '+' : ''}{fmt(calc.annualSavings)}
              </p>
              <p className="font-space text-[13px] text-[#888] mt-3 leading-[1.5]">
                {isPositive
                  ? `That's ${fmt(calc.monthlySavings)} back in your pocket every single month.`
                  : `Switch from ${METHODS.find(m=>m.id===method)?.label.toLowerCase()} to café pricing to see larger savings.`
                }
              </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard
                label="What You Pay Now"
                value={fmt(calc.currentMonthly)}
                sub={`${calc.cupsPerDay} cups/day · 30 days`}
                accent="none"
              />
              <StatCard
                label="Cypher Subscription"
                value={fmt(calc.subMonthly)}
                sub="Machine + beans included"
                accent="teal"
              />
            </div>

            {/* Monthly savings */}
            <StatCard
              label="Monthly Savings"
              value={isPositive ? `+${fmt(calc.monthlySavings)}` : fmt(calc.monthlySavings)}
              sub={isPositive ? 'Every month, indefinitely' : 'Subscription costs more per month'}
              accent={isPositive ? 'teal' : 'none'}
            />

            {/* Break-even indicator */}
            {isPositive ? (
              <div className="bg-[#00B18F]/5 border border-[#00B18F]/20 rounded-2xl px-6 py-4 flex items-center gap-3 transition-all duration-300">
                <span className="text-[28px]">🏆</span>
                <div>
                  <p className="font-space text-[12px] font-semibold text-[#00B18F] tracking-[.05em]">
                    Saving from month 1 — no break-even wait
                  </p>
                  <p className="font-space text-[11px] text-[#666] mt-0.5">
                    At {calc.cupsPerDay} cups/day from {METHODS.find(m => m.id === method)?.label}, the subscription is cheaper immediately.
                  </p>
                </div>
              </div>
            ) : calc.breakEvenMonths !== null ? (
              <div className="bg-white/[0.04] border border-[#C8A96E]/25 rounded-2xl px-6 py-4 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-space text-[11px] font-bold tracking-[.1em] uppercase text-[#C8A96E]">
                    Break-Even Point
                  </p>
                  <span className="font-serif text-[32px] font-semibold text-[#C8A96E] leading-none transition-all duration-500">
                    {calc.breakEvenMonths}
                    <span className="font-space text-[13px] font-normal text-[#888] ml-1">months</span>
                  </span>
                </div>
                {/* Progress bar */}
                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#C8A96E] to-[#e8c98e] rounded-full transition-all duration-700"
                    style={{ width: `${Math.min(100, (1 / calc.breakEvenMonths) * 100 * 3)}%` }}
                  />
                </div>
                <p className="font-space text-[11px] text-[#666] mt-2">
                  After {calc.breakEvenMonths} months the {plan.machine} (AED {calc.machinePrice.toLocaleString()}) is effectively paid for — then your coffee is cheaper than {METHODS.find(m => m.id === method)?.label.toLowerCase()} forever.
                </p>
              </div>
            ) : (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4">
                <p className="font-space text-[12px] text-[#666]">
                  💡 Try the Café comparison — most café drinkers save <span className="text-[#00B18F] font-semibold">AED 1,000+</span> per year with a Cypher subscription.
                </p>
              </div>
            )}

            {/* CTA */}
            <a
              href="https://www.bycypher.com/collections/machines-coffee-subscription"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#00B18F] hover:bg-[#009478] text-white text-center font-space text-[13px] font-bold tracking-[.08em] uppercase py-4 rounded-xl transition-colors mt-2"
            >
              Start Saving — Subscribe Now →
            </a>
          </div>
        </div>

        {/* Bottom footnote */}
        <p className="text-center font-space text-[11px] text-[#444] mt-10">
          Estimates based on 30 days/month. Café prices: espresso AED 18, cappuccino AED 25. Capsule AED 3.70/cup. Home beans AED 3.25/cup. Subscription includes machine + fresh specialty coffee beans.
        </p>
      </div>
    </section>
  );
}
