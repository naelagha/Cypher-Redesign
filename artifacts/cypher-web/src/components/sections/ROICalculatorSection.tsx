import { useState, useMemo } from 'react';
import { Coffee, CupSoda, Info } from 'lucide-react';
import { CyMedal } from '@/components/icons/cypher';
import { useCountUp } from '@/hooks/useCountUp';
import { ArabicKicker } from '@/components/RoasterStamp';
import { PlayfulBlobs } from '@/components/PlayfulBlobs';

const CAFE_ESPRESSO = 18;
const CAFE_CAPPUCCINO = 25;
const CAPSULE_PER_CUP = 3.70;
const BEANS_PER_CUP = 3.25;

const SUBSCRIPTION_PLANS = [
  { id: 'jl05-1kg', label: '1 kg / month', price: 506, machine: 'JL05' },
  { id: 'jl05-2kg', label: '2 kg / month', price: 786, machine: 'JL05' },
  { id: 'jl05-3kg', label: '3 kg / month', price: 1066, machine: 'JL05' },
  { id: 'jl10-1kg', label: '1 kg / month', price: 681, machine: 'JL10' },
  { id: 'jl10-2kg', label: '2 kg / month', price: 961, machine: 'JL10' },
  { id: 'jl10-3kg', label: '3 kg / month', price: 1241, machine: 'JL10' },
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
  const steps = Array.from({ length: max - min + 1 }, (_, i) => i + min);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-stamp text-[12px] font-semibold uppercase tracking-[0.04em] text-black">
          <Icon size={16} strokeWidth={2} className="text-black" />
          <span>{label}</span>
        </span>
        <span className="font-display text-[26px] text-black leading-none tabular-nums">
          {value}
          <span className="font-sans text-[11px] font-normal text-[#5f615f] ml-1">/day</span>
        </span>
      </div>
      {/* Stamped number steppers — pressed state reads like a rubber stamp */}
      <div className="grid grid-cols-6 gap-1.5">
        {steps.map(v => {
          const active = v === value;
          return (
            <button
              key={v}
              type="button"
              aria-label={`${v} per day`}
              aria-pressed={active}
              onClick={() => onChange(v)}
              className={`h-10 rounded-[3px] border-2 border-black font-stamp text-[15px] tabular-nums transition-all duration-100 ${
                active
                  ? 'bg-black text-[#F4EBDB] translate-x-[2px] translate-y-[2px] shadow-none'
                  : 'bg-[#FBF5EA] text-black shadow-[2px_2px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'
              }`}
            >
              {v}
            </button>
          );
        })}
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
  const cardStyle = accent === 'teal' ? 'bg-[#00B18F]/18' : 'bg-[#FBF5EA]';
  const valueColor = 'text-black';

  return (
    <div className={`${cardStyle} border-2 border-black rounded-[4px] shadow-[3px_3px_0_rgba(0,0,0,0.9)] p-5 flex flex-col gap-1.5`}>
      <p className="text-[13px] font-medium text-[#45494B]">{label}</p>
      <p className={`font-display font-extrabold leading-none text-[30px] sm:text-[34px] tabular-nums ${valueColor}`}>
        {value}
      </p>
      {sub && <p className="text-[12px] text-[#5f615f]">{sub}</p>}
    </div>
  );
}

interface ROICalculatorSectionProps {
  monthlyPlanPrice?: number;
  planName?: string;
  showPlanSelector?: boolean;
}

export default function ROICalculatorSection({
  monthlyPlanPrice,
  planName,
  showPlanSelector = monthlyPlanPrice === undefined,
}: ROICalculatorSectionProps = {}) {
  const [espressos, setEspressos] = useState(2);
  const [cappuccinos, setCappuccinos] = useState(1);
  const [method, setMethod] = useState('cafe');
  const [planId, setPlanId] = useState('jl05-1kg');

  const selectedPlan = SUBSCRIPTION_PLANS.find(p => p.id === planId) ?? SUBSCRIPTION_PLANS[0];
  const planPrice = monthlyPlanPrice ?? selectedPlan.price;
  const planMachine = selectedPlan.machine;
  const resolvedPlanName = planName ?? (planMachine === 'JL05' ? 'The Daily' : 'The Barista');

  const calc = useMemo(() => {
    const cupsPerDay = espressos + cappuccinos;
    const dailyCost =
      espressos * costPerCup(method, 'espresso') +
      cappuccinos * costPerCup(method, 'cappuccino');
    const currentMonthly = dailyCost * 30;
    const subMonthly = planPrice;
    const monthlySavings = currentMonthly - subMonthly;
    const annualSavings = monthlySavings * 12;

    return {
      currentMonthly,
      subMonthly,
      monthlySavings,
      annualSavings,
      cupsPerDay,
    };
  }, [espressos, cappuccinos, method, planPrice]);

  const animatedAnnual = useCountUp(calc.annualSavings);
  const animatedMonthly = useCountUp(calc.monthlySavings);

  const fmt = (n: number) =>
    `Dhs. ${Math.abs(n).toLocaleString('en-AE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  const isPositive = calc.monthlySavings > 0;
  const signedFmt = (n: number) => `${n < 0 ? '−' : n > 0 ? '+' : ''}${fmt(n)}`;

  return (
    <section id="roi-calculator" className="relative overflow-hidden py-20 md:py-24 px-6 md:px-12 bg-[#F4EBDB]">
      <PlayfulBlobs variant="warm" opacity={0.14} />
      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="mb-12 max-w-[600px]">
          <ArabicKicker ar="حاسبة التوفير" en="Your coffee, your savings" />
          <h2 className="font-display text-[38px] md:text-[50px] text-black uppercase leading-[1.02] mb-3">
            See what you could save
          </h2>
          <p className="text-[15px] text-[#45494B] leading-[1.65]">
            Set your cups per day and current coffee source to compare it with your selected Cypher Club plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left — Controls */}
          <div className="bg-[#FBF5EA] border-2 border-black rounded-[4px] shadow-[5px_5px_0_rgba(0,0,0,0.9)] p-6 sm:p-8 flex flex-col gap-7">
            <div className="flex flex-col gap-6">
              <Slider label="Espressos" value={espressos} min={0} max={5} onChange={setEspressos} icon="espresso" />
              <Slider label="Cappuccinos & lattes" value={cappuccinos} min={0} max={5} onChange={setCappuccinos} icon="milk" />
            </div>

            <div className="border-t border-black/12" />

            {/* Current method — quiet segmented control (no pills) */}
            <div>
              <p className="font-stamp text-[12px] font-semibold uppercase tracking-[0.04em] text-black mb-2.5">
                Where I currently get coffee
              </p>
              <div className="grid grid-cols-3 gap-2">
                {METHODS.map(m => {
                  const active = method === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMethod(m.id)}
                      className={`py-2.5 px-2 rounded-[3px] border-2 border-black font-stamp text-[12.5px] uppercase tracking-[0.02em] transition-all duration-100 ${
                        active
                          ? 'bg-black text-[#F4EBDB] translate-x-[2px] translate-y-[2px] shadow-none'
                          : 'bg-[#FBF5EA] text-black shadow-[2px_2px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
              <p className="font-stamp text-[11.5px] text-[#45494B] mt-2.5">
                {method === 'cafe' && `Espresso Dhs. ${CAFE_ESPRESSO.toFixed(2)} · Cappuccino Dhs. ${CAFE_CAPPUCCINO.toFixed(2)} / cup`}
                {method === 'capsules' && `Dhs. 3.70 / capsule (Dhs. 37.00 box of 10)`}
                {method === 'beans' && `Dhs. 3.25 / cup (Dhs. 65.00 / 250g · ~20 shots)`}
              </p>
            </div>

            <div className="border-t border-black/12" />

            {/* Use the page's selected plan when embedded; retain the full selector on the home page. */}
            {showPlanSelector ? (
              <div>
                <p className="font-stamp text-[12px] font-semibold uppercase tracking-[0.04em] text-black mb-2.5">The Cypher Club plan</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SUBSCRIPTION_PLANS.map(p => {
                    const active = planId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPlanId(p.id)}
                        data-testid={`button-roi-plan-${p.id}`}
                        className={`text-left p-3.5 rounded-[3px] border-2 border-black transition-all duration-100 ${
                          active
                            ? 'bg-[#00B18F] text-black translate-x-[2px] translate-y-[2px] shadow-none'
                            : 'bg-[#FBF5EA] text-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'
                        }`}
                      >
                        <div className="font-stamp text-[10px] uppercase tracking-[0.05em] mb-1 pb-1 border-b border-dashed border-black/40">
                          {p.machine === 'JL05' ? 'The Daily' : 'The Barista'}
                        </div>
                        <div className="font-display text-[14px] uppercase leading-none">{p.label}</div>
                        <div className="text-[12.5px] mt-1 tabular-nums font-semibold">
                          Dhs. {p.price.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[12px] text-[#5f615f] mt-2">Machine + fresh specialty coffee included monthly</p>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4 border border-black/12 bg-[#F4EBDB] rounded-[4px] p-4">
                <div>
                  <p className="font-stamp text-[11px] uppercase tracking-[.05em] text-[#5f615f]">Your selected plan</p>
                  <p className="font-display text-[16px] uppercase text-black">{planName ?? resolvedPlanName}</p>
                </div>
                <p className="font-display text-[19px] text-black tabular-nums">
                  Dhs. {planPrice.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo
                </p>
              </div>
            )}
          </div>

          {/* Right — Output */}
          <div className="flex flex-col gap-4">
            {/* Hero savings — a printed "savings ticket": engraved gold sunburst + halftone
                on ink, dashed perforation edge, gold payoff. (Cypher print language, no flat cobalt.) */}
            <div className="relative overflow-hidden rounded-[4px] p-7 bg-[#1C1A17] border-2 border-black shadow-[4px_4px_0_rgba(0,0,0,0.9)]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-50"
                  style={{ backgroundImage: 'radial-gradient(rgba(243,193,60,0.14) 1px, transparent 1.4px)', backgroundSize: '7px 7px' }}
                />
                <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full" style={{ color: '#F3C13C' }}>
                  <g stroke="currentColor" fill="none" opacity="0.14" strokeWidth="0.8">
                    {Array.from({ length: 19 }, (_, i) => {
                      const a = Math.PI * (i / 18);
                      return <line key={i} x1="160" y1="4" x2={(160 - Math.cos(a) * 250).toFixed(1)} y2={(4 + Math.sin(a) * 250).toFixed(1)} />;
                    })}
                  </g>
                </svg>
                <svg viewBox="0 0 24 24" className="absolute right-5 top-5 h-5 w-5" style={{ color: '#F3C13C' }}>
                  <path d="M12 2 q1.3 6.6 10 10 q-8.7 3.4 -10 10 q-1.3 -6.6 -10 -10 q8.7 -3.4 10 -10 z" fill="currentColor" opacity="0.85" />
                </svg>
              </div>
              <div className="pointer-events-none absolute inset-[7px] rounded-[2px] border border-dashed" style={{ borderColor: 'rgba(243,193,60,0.32)' }} />
              <div className="relative z-10">
                <p className="font-stamp text-[12px] uppercase tracking-[.06em] font-semibold text-[#F3C13C]/85 mb-2">
                  {isPositive ? '12-month savings' : '12-month difference'}
                </p>
                <p
                  className={`font-display leading-none text-[48px] sm:text-[58px] tabular-nums ${isPositive ? 'text-[#F3C13C]' : 'text-[#F4EBDB]'}`}
                  style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.4)' }}
                >
                  {signedFmt(animatedAnnual)}
                </p>
                <p className="text-[14px] text-white/85 mt-3 leading-[1.5]">
                  {isPositive
                    ? `That's ${fmt(animatedMonthly)} back in your pocket every single month.`
                    : `Switch from ${METHODS.find(m => m.id === method)?.label.toLowerCase()} to café pricing to see larger savings.`}
                </p>
              </div>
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
                value={signedFmt(animatedMonthly)}
              sub={isPositive ? 'Every month, indefinitely' : 'Subscription costs more per month'}
              accent={isPositive ? 'teal' : 'none'}
            />

            {/* Break-even */}
            {isPositive ? (
              <div className="bg-[#00B18F]/15 border border-[#00B18F]/45 rounded-[4px] px-5 py-4 flex items-start gap-3">
                <CyMedal size={18} className="text-black shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] font-semibold text-[#006854]">
                    Saving from month 1 — no break-even wait
                  </p>
                  <p className="text-[12.5px] text-[#45494B] mt-0.5">
                    At {calc.cupsPerDay} cups/day from {METHODS.find(m => m.id === method)?.label}, the subscription is cheaper immediately.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-[#FBF5EA] border border-black/12 rounded-[4px] px-5 py-4 flex items-start gap-2.5">
                <Info size={16} strokeWidth={1.75} className="text-black shrink-0 mt-0.5" />
                <p className="text-[13px] text-[#45494B]">
                  At these settings, The Cypher Club is {fmt(Math.abs(calc.monthlySavings))} more per month than {METHODS.find(m => m.id === method)?.label.toLowerCase()}. More daily cups may change the comparison. After 12 monthly payments, your machine is yours.
                </p>
              </div>
            )}

            <a
              href="/subscription#choose-plan"
              className="inline-flex items-center justify-center gap-2 w-full bg-black hover:bg-[#202223] text-white text-[14px] font-semibold py-4 rounded-[4px] transition-colors mt-1"
            >
              <span>Build my plan</span>
            </a>
            <p className="text-center text-[12px] text-[#45494B]">
              Freshly roasted to order · Direct trade certified · 48-hour machine replacement guarantee
            </p>
          </div>
        </div>

        <p className="text-center text-[12px] text-[#5f615f] mt-10">
          Estimates based on 30 days/month. Café prices: espresso Dhs. 18.00, cappuccino Dhs. 25.00. Capsule Dhs. 3.70/cup. Home beans Dhs. 3.25/cup. Subscription includes machine + fresh specialty coffee beans.
        </p>
      </div>
    </section>
  );
}
