import { useState, useMemo } from 'react';
import { useCountUp } from '@/hooks/useCountUp';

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
        <span className="font-space text-[13px] font-medium text-[#3D3830] tracking-[.03em]">
          {emoji} {label}
        </span>
        <span className="font-serif text-[28px] font-semibold text-[#0D0D0D] leading-none">
          {value}
          <span className="font-space text-[12px] font-normal text-[#6B6B6B] ml-1">/day</span>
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
            <span key={i} className={`font-space text-[12px] ${i === value - min ? 'text-[#007A62] font-bold' : 'text-[#6B6B6B]'}`}>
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
    accent === 'teal' ? 'border-[#007A62]/35' :
    accent === 'gold' ? 'border-[#C8A96E]/50' :
    'border-[#0D0D0D]/[0.08]';
  const valueColor =
    accent === 'teal' ? 'text-[#007A62]' :
    accent === 'gold' ? 'text-[#8A6828]' :
    'text-[#0D0D0D]';

  return (
    <div className={`bg-white border ${borderColor} rounded-2xl p-6 flex flex-col gap-2 transition-all duration-300 shadow-sm`}>
      <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#6B6B6B]">{label}</p>
      <p className={`font-serif font-semibold leading-none transition-all duration-500 ${large ? 'text-[52px]' : 'text-[36px]'} ${valueColor}`}>
        {value}
      </p>
      {sub && <p className="font-space text-[12px] text-[#6B6B6B]">{sub}</p>}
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

    const machinePrice = plan.machine === 'JL05' ? 2899 : 4999;
    const extraPerMonth = subMonthly - currentMonthly;
    const breakEvenMonths: number | null =
      extraPerMonth > 0 ? Math.ceil(machinePrice / extraPerMonth) : null;

    return { currentMonthly, subMonthly, monthlySavings, annualSavings, cupsPerDay, breakEvenMonths, machinePrice, extraPerMonth };
  }, [espressos, cappuccinos, method, plan]);

  const animatedAnnual = useCountUp(calc.annualSavings);
  const animatedMonthly = useCountUp(calc.monthlySavings);

  const fmt = (n: number) =>
    `Dhs. ${Math.abs(n).toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const isPositive = calc.monthlySavings > 0;

  return (
    <section id="roi-calculator" className="py-24 px-6 md:px-12 bg-[#F7F4EF] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full opacity-[0.07] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00B18F 0%, transparent 70%)' }} />

      <div className="max-w-[1200px] mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-space text-[12px] font-bold tracking-[.14em] uppercase text-[#007A62] mb-4">
            Your Coffee. Your Savings.
          </p>
          <h2 className="font-serif text-[44px] md:text-[56px] font-bold text-[#0D0D0D] leading-tight mb-4">
            Calculate Your <em className="text-[#8A6828] italic">ROI</em>
          </h2>
          <p className="font-sans text-[16px] text-[#555] max-w-[520px] mx-auto leading-[1.7]">
            See exactly how much you save each month when you ditch the café queue and brew specialty coffee at home.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Left — Controls */}
          <div className="bg-white border border-[#0D0D0D]/[0.08] rounded-3xl p-8 flex flex-col gap-8 shadow-sm">

            {/* Drink sliders */}
            <div className="flex flex-col gap-7">
              <Slider label="Espressos" value={espressos} min={0} max={5} onChange={setEspressos} emoji="☕" />
              <Slider label="Cappuccinos / Lattes" value={cappuccinos} min={0} max={5} onChange={setCappuccinos} emoji="🥛" />
            </div>

            <div className="border-t border-[#0D0D0D]/[0.08]" />

            {/* Current method */}
            <div>
              <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#555] mb-3">
                I currently get my coffee from
              </p>
              <div className="flex gap-2 flex-wrap">
                {METHODS.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={`font-space text-[12px] font-semibold tracking-[.05em] uppercase px-4 py-2.5 rounded-full border transition-all ${
                      method === m.id
                        ? 'bg-[#231712] border-[#231712] text-white'
                        : 'border-[#0D0D0D]/20 text-[#555] hover:border-[#231712] hover:text-[#231712]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <p className="font-space text-[12px] text-[#6B6B6B] mt-2.5">
                {method === 'cafe' && `Espresso Dhs. ${CAFE_ESPRESSO.toFixed(2)} · Cappuccino Dhs. ${CAFE_CAPPUCCINO.toFixed(2)} per cup`}
                {method === 'capsules' && `Dhs. 3.70 per capsule (Dhs. 37.00 box of 10)`}
                {method === 'beans' && `Dhs. 3.25 per cup (Dhs. 65.00 / 250g · ~20 shots)`}
              </p>
            </div>

            <div className="border-t border-[#0D0D0D]/[0.08]" />

            {/* Subscription plan selector */}
            <div>
              <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#555] mb-3">
                Cypher subscription plan
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUBSCRIPTION_PLANS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setPlanId(p.id)}
                    className={`font-space text-[12px] font-semibold tracking-[.04em] px-3 py-3 rounded-xl border transition-all text-left ${
                      planId === p.id
                        ? 'bg-[#231712]/[0.06] border-[#231712] text-[#0D0D0D]'
                        : 'border-[#0D0D0D]/15 text-[#555] hover:border-[#0D0D0D]/35'
                    }`}
                  >
                    <div className={`text-[11px] font-bold tracking-[.08em] uppercase mb-0.5 ${planId === p.id ? 'text-[#007A62]' : 'text-[#6B6B6B]'}`}>
                      {p.machine}
                    </div>
                    <div>{p.label.split('·')[1].trim()}</div>
                    <div className={`text-[13px] mt-0.5 ${planId === p.id ? 'text-[#0D0D0D]' : 'text-[#6B6B6B]'}`}>
                      Dhs. {p.price.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo
                    </div>
                  </button>
                ))}
              </div>
              <p className="font-space text-[12px] text-[#6B6B6B] mt-2">
                Machine + fresh specialty coffee included monthly
              </p>
            </div>
          </div>

          {/* Right — Output */}
          <div className="flex flex-col gap-4">

            {/* Hero savings */}
            <div className={`rounded-3xl p-8 relative overflow-hidden transition-all duration-300 border shadow-sm ${
              isPositive
                ? 'bg-gradient-to-br from-[#FBF6EC] to-white border-[#C8A96E]/40'
                : 'bg-white border-[#0D0D0D]/[0.08]'
            }`}>
              {isPositive && (
                <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full opacity-20 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse, #C8A96E 0%, transparent 70%)' }} />
              )}
              <p className="font-space text-[12px] font-bold tracking-[.12em] uppercase text-[#8A6828] mb-2">
                {isPositive ? '12-Month Savings' : '12-Month Difference'}
              </p>
              <p className={`font-serif font-semibold leading-none text-[64px] tabular-nums ${isPositive ? 'text-[#8A6828]' : 'text-[#0D0D0D]'}`}>
                {isPositive ? '+' : ''}{fmt(animatedAnnual)}
              </p>
              <p className="font-space text-[13px] text-[#555] mt-3 leading-[1.5]">
                {isPositive
                  ? `That's ${fmt(animatedMonthly)} back in your pocket every single month.`
                  : `Switch from ${METHODS.find(m => m.id === method)?.label.toLowerCase()} to café pricing to see larger savings.`
                }
              </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard label="What You Pay Now" value={fmt(calc.currentMonthly)} sub={`${calc.cupsPerDay} cups/day · 30 days`} accent="none" />
              <StatCard label="Cypher Subscription" value={fmt(calc.subMonthly)} sub="Machine + beans included" accent="teal" />
            </div>

            <StatCard
              label="Monthly Savings"
              value={isPositive ? `+${fmt(animatedMonthly)}` : fmt(animatedMonthly)}
              sub={isPositive ? 'Every month, indefinitely' : 'Subscription costs more per month'}
              accent={isPositive ? 'teal' : 'none'}
            />

            {/* Break-even */}
            {isPositive ? (
              <div className="bg-[#00B18F]/[0.1] border border-[#007A62]/30 rounded-2xl px-6 py-4 flex items-center gap-3 transition-all duration-300">
                <span className="text-[28px]">🏆</span>
                <div>
                  <p className="font-space text-[13px] font-semibold text-[#007A62] tracking-[.04em]">
                    Saving from month 1 — no break-even wait
                  </p>
                  <p className="font-space text-[12px] text-[#555] mt-0.5">
                    At {calc.cupsPerDay} cups/day from {METHODS.find(m => m.id === method)?.label}, the subscription is cheaper immediately.
                  </p>
                </div>
              </div>
            ) : calc.breakEvenMonths !== null ? (
              <div className="bg-white border border-[#C8A96E]/40 rounded-2xl px-6 py-4 shadow-sm transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-space text-[12px] font-bold tracking-[.1em] uppercase text-[#8A6828]">
                    Break-Even Point
                  </p>
                  <span className="font-serif text-[32px] font-semibold text-[#8A6828] leading-none transition-all duration-500">
                    {calc.breakEvenMonths}
                    <span className="font-space text-[13px] font-normal text-[#6B6B6B] ml-1">months</span>
                  </span>
                </div>
                <div className="h-1.5 bg-[#0D0D0D]/[0.08] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#C8A96E] to-[#e8c98e] rounded-full transition-all duration-700"
                    style={{ width: `${Math.min(100, (1 / calc.breakEvenMonths) * 100 * 3)}%` }}
                  />
                </div>
                <p className="font-space text-[12px] text-[#6B6B6B] mt-2">
                  After {calc.breakEvenMonths} months the {plan.machine} ({fmt(calc.machinePrice)}) is effectively paid for — then your coffee is cheaper than {METHODS.find(m => m.id === method)?.label.toLowerCase()} forever.
                </p>
              </div>
            ) : (
              <div className="bg-white border border-[#0D0D0D]/[0.08] rounded-2xl px-6 py-4 shadow-sm">
                <p className="font-space text-[13px] text-[#555]">
                  💡 Try the Café comparison — most café drinkers save <span className="text-[#007A62] font-semibold">Dhs. 1,000.00+</span> per year with a Cypher subscription.
                </p>
              </div>
            )}

            {/* CTA */}
            <a
              href="/subscription"
              className="block w-full bg-[#231712] hover:bg-[#3A271F] text-white text-center font-space text-[13px] font-bold tracking-[.08em] uppercase py-4 rounded-xl transition-colors mt-2"
            >
              Start Saving — Subscribe Now →
            </a>
            <p className="text-center text-[12px] text-[#555]">
              Freshly roasted to order · Direct trade certified · 48-hour machine replacement guarantee
            </p>
          </div>
        </div>

        <p className="text-center font-space text-[12px] text-[#6B6B6B] mt-10">
          Estimates based on 30 days/month. Café prices: espresso Dhs. 18.00, cappuccino Dhs. 25.00. Capsule Dhs. 3.70/cup. Home beans Dhs. 3.25/cup. Subscription includes machine + fresh specialty coffee beans.
        </p>
      </div>
    </section>
  );
}
