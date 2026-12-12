import { useState, useMemo } from 'react';
import { Coffee, CupSoda, Award, Info, ArrowRight } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';
import { ArabicKicker } from '@/components/RoasterStamp';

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
  { id: 'beans', label: 'Beans at home' },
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
  icon: 'espresso' | 'milk';
}

function Slider({ label, value, min, max, onChange, icon }: SliderProps) {
  const Icon = icon === 'espresso' ? Coffee : CupSoda;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-black">
          <Icon size={16} strokeWidth={1.75} className="text-[#45494B]" />
          <span>{label}</span>
        </span>
        <span className="font-display text-[26px] text-black leading-none tabular-nums">
          {value}
          <span className="font-sans text-[12px] font-normal text-[#868785] ml-1">/day</span>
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
        <div className="flex justify-between mt-1.5">
          {Array.from({ length: max - min + 1 }, (_, i) => (
            <span
              key={i}
              className={`font-stamp text-[11px] ${
                i === value - min ? 'text-black font-semibold' : 'text-[#868785]'
              }`}
            >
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
  accent?: 'teal' | 'none';
}

function StatCard({ label, value, sub, accent = 'none' }: StatCardProps) {
  const borderColor =
    accent === 'teal' ? 'border-[#00B18F]/50' : 'border-black/12';
  const valueColor = accent === 'teal' ? 'text-black' : 'text-black';

  return (
    <div className={`bg-[#FBF5EA] border ${borderColor} rounded-[4px] p-5 flex flex-col gap-1.5`}>
      <p className="text-[13px] font-medium text-[#45494B]">{label}</p>
      <p className={`font-display font-extrabold leading-none text-[30px] sm:text-[34px] tabular-nums ${valueColor}`}>
        {value}
      </p>
      {sub && <p className="text-[12px] text-[#868785]">{sub}</p>}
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

    return {
      currentMonthly,
      subMonthly,
      monthlySavings,
      annualSavings,
      cupsPerDay,
      breakEvenMonths,
      machinePrice,
      extraPerMonth,
    };
  }, [espressos, cappuccinos, method, plan]);

  const animatedAnnual = useCountUp(calc.annualSavings);
  const animatedMonthly = useCountUp(calc.monthlySavings);

  const fmt = (n: number) =>
    `Dhs. ${Math.abs(n).toLocaleString('en-AE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  const isPositive = calc.monthlySavings > 0;

  return (
    <section id="roi-calculator" className="py-20 md:py-24 px-6 md:px-12 bg-[#F4EBDB]">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="mb-12 max-w-[600px]">
          <ArabicKicker ar="حاسبة التوفير" en="Your coffee, your savings" />
          <h2 className="font-display text-[38px] md:text-[50px] text-black uppercase leading-[1.02] mb-3">
            Calculate your ROI
          </h2>
          <p className="text-[15px] text-[#45494B] leading-[1.65]">
            See how much you save each month when you ditch the café queue and brew specialty coffee at home.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left — Controls */}
          <div className="bg-[#FBF5EA] border border-black/12 rounded-[4px] p-6 sm:p-8 flex flex-col gap-7">
            <div className="flex flex-col gap-6">
              <Slider label="Espressos" value={espressos} min={0} max={5} onChange={setEspressos} icon="espresso" />
              <Slider label="Cappuccinos & lattes" value={cappuccinos} min={0} max={5} onChange={setCappuccinos} icon="milk" />
            </div>

            <div className="border-t border-black/12" />

            {/* Current method — quiet segmented control (no pills) */}
            <div>
              <p className="text-[13px] font-semibold text-black mb-2.5">
                Where I currently get coffee
              </p>
              <div className="grid grid-cols-3 gap-1 bg-[#F4EBDB] p-1 rounded-[4px] border border-black/12">
                {METHODS.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`text-[13px] font-semibold py-2 px-3 rounded-[6px] transition-colors ${
                      method === m.id
                        ? 'bg-black text-white'
                        : 'text-[#45494B] hover:text-black'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <p className="font-stamp text-[11.5px] text-[#45494B] mt-2.5">
                {method === 'cafe' && `Espresso Dhs. ${CAFE_ESPRESSO.toFixed(2)} · Cappuccino Dhs. ${CAFE_CAPPUCCINO.toFixed(2)} / cup`}
                {method === 'capsules' && `Dhs. 3.70 / capsule (Dhs. 37.00 box of 10)`}
                {method === 'beans' && `Dhs. 3.25 / cup (Dhs. 65.00 / 250g · ~20 shots)`}
              </p>
            </div>

            <div className="border-t border-black/12" />

            {/* Subscription plan selector */}
            <div>
              <p className="text-[13px] font-semibold text-black mb-2.5">
                Cypher subscription plan
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUBSCRIPTION_PLANS.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlanId(p.id)}
                    className={`text-[12.5px] font-semibold px-3 py-3 rounded-[8px] border transition-colors text-left ${
                      planId === p.id
                        ? 'bg-[#F4EBDB] border-black text-black'
                        : 'bg-[#FBF5EA] border-black/14 text-[#45494B] hover:border-black/40'
                    }`}
                  >
                    <div className={`font-stamp text-[10.5px] uppercase mb-0.5 ${planId === p.id ? 'text-[#334FB4]' : 'text-[#868785]'}`}>
                      {p.machine}
                    </div>
                    <div>{p.label.split('·')[1].trim()}</div>
                    <div className="text-[12.5px] mt-0.5 tabular-nums">
                      Dhs. {p.price.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-[12px] text-[#868785] mt-2">
                Machine + fresh specialty coffee included monthly
              </p>
            </div>
          </div>

          {/* Right — Output */}
          <div className="flex flex-col gap-4">
            {/* Hero savings — clean solid card, no glow or gradient wash */}
            <div className="rounded-[4px] p-7 bg-[#FBF5EA] border border-black/15">
              <p className="text-[13px] font-semibold text-[#334FB4] mb-2">
                {isPositive ? '12-month savings' : '12-month difference'}
              </p>
              <p className={`font-display leading-none text-[48px] sm:text-[56px] tabular-nums ${isPositive ? 'text-[#334FB4]' : 'text-black'}`}>
                {isPositive ? '+' : ''}
                {fmt(animatedAnnual)}
              </p>
              <p className="text-[14px] text-[#45494B] mt-3 leading-[1.5]">
                {isPositive
                  ? `That's ${fmt(animatedMonthly)} back in your pocket every single month.`
                  : `Switch from ${METHODS.find(m => m.id === method)?.label.toLowerCase()} to café pricing to see larger savings.`}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <StatCard
                label="What you pay now"
                value={fmt(calc.currentMonthly)}
                sub={`${calc.cupsPerDay} cups/day · 30 days`}
              />
              <StatCard
                label="Cypher subscription"
                value={fmt(calc.subMonthly)}
                sub="Machine + beans included"
                accent="teal"
              />
            </div>

            <StatCard
              label="Monthly savings"
              value={isPositive ? `+${fmt(animatedMonthly)}` : fmt(animatedMonthly)}
              sub={isPositive ? 'Every month, indefinitely' : 'Subscription costs more per month'}
              accent={isPositive ? 'teal' : 'none'}
            />

            {/* Break-even */}
            {isPositive ? (
              <div className="bg-[#00B18F]/15 border border-[#00B18F]/45 rounded-[4px] px-5 py-4 flex items-start gap-3">
                <Award size={18} strokeWidth={1.75} className="text-black shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] font-semibold text-[#006854]">
                    Saving from month 1 — no break-even wait
                  </p>
                  <p className="text-[12.5px] text-[#45494B] mt-0.5">
                    At {calc.cupsPerDay} cups/day from {METHODS.find(m => m.id === method)?.label}, the subscription is cheaper immediately.
                  </p>
                </div>
              </div>
            ) : calc.breakEvenMonths !== null ? (
              <div className="bg-[#FBF5EA] border border-black/12 rounded-[4px] px-5 py-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] font-semibold text-black">Break-even point</p>
                  <span className="font-display text-[28px] text-black leading-none tabular-nums">
                    {calc.breakEvenMonths}
                    <span className="font-sans text-[13px] font-normal text-[#868785] ml-1">months</span>
                  </span>
                </div>
                <div className="h-1.5 bg-black/10 rounded-[2px] overflow-hidden">
                  <div
                    className="h-full bg-[#334FB4] rounded-[2px] transition-all duration-500"
                    style={{ width: `${Math.min(100, (1 / calc.breakEvenMonths) * 100 * 3)}%` }}
                  />
                </div>
                <p className="text-[12px] text-[#45494B] mt-2">
                  After {calc.breakEvenMonths} months the {plan.machine} ({fmt(calc.machinePrice)}) is effectively paid for.
                </p>
              </div>
            ) : (
              <div className="bg-[#FBF5EA] border border-black/12 rounded-[4px] px-5 py-4 flex items-start gap-2.5">
                <Info size={16} strokeWidth={1.75} className="text-black shrink-0 mt-0.5" />
                <p className="text-[13px] text-[#45494B]">
                  Try the Café comparison — most café drinkers save <span className="text-[#334FB4] font-semibold">Dhs. 1,000.00+</span> per year with a Cypher subscription.
                </p>
              </div>
            )}

            <a
              href="/subscription"
              className="inline-flex items-center justify-center gap-2 w-full bg-black hover:bg-[#202223] text-white text-[14px] font-semibold py-4 rounded-[4px] transition-colors mt-1"
            >
              <span>Start saving — subscribe now</span>
              <ArrowRight size={16} strokeWidth={1.75} />
            </a>
            <p className="text-center text-[12px] text-[#45494B]">
              Freshly roasted to order · Direct trade certified · 48-hour machine replacement guarantee
            </p>
          </div>
        </div>

        <p className="text-center text-[12px] text-[#868785] mt-10">
          Estimates based on 30 days/month. Café prices: espresso Dhs. 18.00, cappuccino Dhs. 25.00. Capsule Dhs. 3.70/cup. Home beans Dhs. 3.25/cup. Subscription includes machine + fresh specialty coffee beans.
        </p>
      </div>
    </section>
  );
}
