import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { useCountUp } from '@/hooks/useCountUp';

// ─── Constants ────────────────────────────────────────────────────────────────

const CAPSULE_PER_CUP = 3.7;
const BEANS_PER_CUP = 3.25;
// Marginal bean cost per kg in a Cypher subscription
const CYPHER_BEAN_COST_PER_KG = 280;
// Cups per kg of beans (~8g per espresso shot, practical average ~120 cups/kg)
const CUPS_PER_KG = 120;
// Maintenance: 2 services/year @ AED 150 each = AED 300/year
const MAINTENANCE_SERVICES_PER_YEAR = 2;
const MAINTENANCE_COST_PER_SERVICE = 150;

const MACHINES = [
  { id: 'JL05', label: 'JL05 — The Everyday Specialist', retail: 2899 },
  { id: 'JL10', label: 'JL10 — The Connoisseur\'s Choice', retail: 4999 },
];

const SUBSCRIPTION_PLANS = [
  { id: 'jl05-1kg', label: 'JL05 · 1 kg/mo', price: 506, machine: 'JL05', kg: 1 },
  { id: 'jl05-2kg', label: 'JL05 · 2 kg/mo', price: 786, machine: 'JL05', kg: 2 },
  { id: 'jl05-3kg', label: 'JL05 · 3 kg/mo', price: 1066, machine: 'JL05', kg: 3 },
  { id: 'jl10-1kg', label: 'JL10 · 1 kg/mo', price: 681, machine: 'JL10', kg: 1 },
  { id: 'jl10-2kg', label: 'JL10 · 2 kg/mo', price: 961, machine: 'JL10', kg: 2 },
  { id: 'jl10-3kg', label: 'JL10 · 3 kg/mo', price: 1241, machine: 'JL10', kg: 3 },
];

const KG_OPTIONS = [1, 2, 3];

const fmt = (n: number, decimals = 0) =>
  `AED ${Math.abs(n).toLocaleString('en-AE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;

// ─── Shared sub-components ─────────────────────────────────────────────────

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
      <p className={`font-serif font-semibold leading-none transition-all duration-500 ${large ? 'text-[44px]' : 'text-[32px]'} ${valueColor}`}>
        {value}
      </p>
      {sub && <p className="font-space text-[12px] text-[#555]">{sub}</p>}
    </div>
  );
}

interface DrinkSliderProps {
  label: string;
  emoji: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}

function DrinkSlider({ label, emoji, value, min, max, onChange }: DrinkSliderProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="font-space text-[13px] font-medium text-[#ccc] tracking-[.03em]">
          {emoji} {label}
        </span>
        <span className="font-serif text-[26px] font-semibold text-white leading-none">
          {value}
          <span className="font-space text-[11px] font-normal text-[#888] ml-1">/day</span>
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

interface DurationSliderProps {
  value: number;
  onChange: (v: number) => void;
}

function DurationSlider({ value, onChange }: DurationSliderProps) {
  const marks = [6, 12, 18, 24, 30, 36];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="font-space text-[13px] font-medium text-[#ccc] tracking-[.03em]">
          📅 Subscription duration
        </span>
        <span className="font-serif text-[26px] font-semibold text-white leading-none">
          {value}
          <span className="font-space text-[11px] font-normal text-[#888] ml-1">months</span>
        </span>
      </div>
      <input
        type="range"
        min={6}
        max={36}
        step={6}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="cypher-range w-full"
      />
      <div className="flex justify-between">
        {marks.map(m => (
          <span key={m} className={`font-space text-[10px] ${m === value ? 'text-[#00B18F]' : 'text-[#444]'}`}>
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Tab 1: Coffee Savings Calculator ─────────────────────────────────────

interface ComparisonPanelProps {
  label: string;
  icon: string;
  theirMonthly: number;
  cypherMonthly: number;
  monthlySaving: number;
  annualSaving: number;
  perCupHint: string;
}

function ComparisonPanel({ label, icon, theirMonthly, cypherMonthly, monthlySaving, annualSaving, perCupHint }: ComparisonPanelProps) {
  const animAnnual = useCountUp(annualSaving);
  const animMonthly = useCountUp(monthlySaving);
  const animTheir = useCountUp(theirMonthly);
  const animCypher = useCountUp(cypherMonthly);
  const isPositive = monthlySaving > 0;

  return (
    <div className={`rounded-2xl p-6 border flex flex-col gap-4 transition-all duration-300 ${
      isPositive
        ? 'bg-gradient-to-br from-[#C8A96E]/8 to-transparent border-[#C8A96E]/25'
        : 'bg-white/[0.03] border-white/[0.07]'
    }`}>
      {/* Header */}
      <div className="flex items-center gap-2">
        <span className="text-[20px]">{icon}</span>
        <p className="font-space text-[11px] font-bold tracking-[.1em] uppercase text-[#888]">
          vs {label}
        </p>
      </div>

      {/* Annual saving — hero number */}
      <div>
        <p className="font-space text-[10px] font-semibold tracking-[.1em] uppercase text-[#555] mb-1">
          Annual Saving
        </p>
        <p className={`font-serif font-semibold leading-none text-[48px] tabular-nums ${isPositive ? 'text-[#C8A96E]' : 'text-[#666]'}`}>
          {isPositive ? '+' : ''}{fmt(animAnnual)}
        </p>
      </div>

      <div className="border-t border-white/[0.06]" />

      {/* Monthly breakdown */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-space text-[11px] text-[#555]">{label}</span>
          <span className="font-space text-[13px] font-semibold text-[#aaa] tabular-nums">{fmt(animTheir)}<span className="text-[10px] text-[#555] ml-1">/mo</span></span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-space text-[11px] text-[#00B18F]">Cypher Beans</span>
          <span className="font-space text-[13px] font-semibold text-[#00B18F] tabular-nums">{fmt(animCypher)}<span className="text-[10px] text-[#00B18F]/60 ml-1">/mo</span></span>
        </div>
        <div className="h-px bg-white/[0.06] my-0.5" />
        <div className="flex items-center justify-between">
          <span className="font-space text-[11px] font-semibold text-[#777]">Monthly saving</span>
          <span className={`font-space text-[14px] font-bold tabular-nums ${isPositive ? 'text-[#C8A96E]' : 'text-[#555]'}`}>
            {isPositive ? '+' : ''}{fmt(animMonthly)}
          </span>
        </div>
      </div>

      <p className="font-space text-[10px] text-[#444] leading-[1.6]">{perCupHint}</p>
    </div>
  );
}

function CoffeeSavingsTab() {
  const [espressos, setEspressos] = useState(2);
  const [cappuccinos, setCappuccinos] = useState(1);
  const [kg, setKg] = useState(2);

  const calc = useMemo(() => {
    const cupsPerDay = espressos + cappuccinos;
    const cupsPerMonth = cupsPerDay * 30;

    const capsuleMonthly = cupsPerMonth * CAPSULE_PER_CUP;
    const beansMonthly = cupsPerMonth * BEANS_PER_CUP;
    const cypherBeansMonthly = kg * CYPHER_BEAN_COST_PER_KG;

    const savingVsCapsules = capsuleMonthly - cypherBeansMonthly;
    const savingVsBeans = beansMonthly - cypherBeansMonthly;

    return {
      cupsPerDay,
      cupsPerMonth,
      capsuleMonthly,
      beansMonthly,
      cypherBeansMonthly,
      savingVsCapsules,
      annualVsCapsules: savingVsCapsules * 12,
      savingVsBeans,
      annualVsBeans: savingVsBeans * 12,
    };
  }, [espressos, cappuccinos, kg]);

  const cypherPerCup = CYPHER_BEAN_COST_PER_KG / CUPS_PER_KG;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      {/* Controls */}
      <div className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8 flex flex-col gap-8">
        <div className="flex flex-col gap-7">
          <DrinkSlider label="Espressos" emoji="☕" value={espressos} min={0} max={5} onChange={setEspressos} />
          <DrinkSlider label="Cappuccinos / Lattes" emoji="🥛" value={cappuccinos} min={0} max={5} onChange={setCappuccinos} />
        </div>

        <div className="border-t border-white/[0.06]" />

        <div>
          <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#666] mb-3">
            Cypher bean tier
          </p>
          <div className="flex gap-3">
            {KG_OPTIONS.map(k => (
              <button
                key={k}
                onClick={() => setKg(k)}
                className={`flex-1 font-space text-[12px] font-semibold tracking-[.04em] px-3 py-3 rounded-xl border transition-all text-center ${
                  kg === k
                    ? 'bg-[#00B18F]/10 border-[#00B18F] text-white'
                    : 'border-white/[0.1] text-[#777] hover:border-white/20'
                }`}
              >
                <div className={`text-[10px] font-bold tracking-[.08em] uppercase mb-0.5 ${kg === k ? 'text-[#00B18F]' : 'text-[#555]'}`}>
                  Beans
                </div>
                <div>{k} kg/mo</div>
                <div className={`text-[13px] mt-0.5 ${kg === k ? 'text-white' : 'text-[#999]'}`}>
                  AED {(k * CYPHER_BEAN_COST_PER_KG).toLocaleString()}/mo
                </div>
              </button>
            ))}
          </div>
          <p className="font-space text-[11px] text-[#555] mt-2">
            {kg} kg ≈ {(kg * CUPS_PER_KG).toLocaleString()} cups · AED {cypherPerCup.toFixed(2)}/cup · beans only, machine not included
          </p>
        </div>

        <div className="border-t border-white/[0.06]" />

        {/* Summary row */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-space text-[11px] text-[#555]">Cups per day</span>
            <span className="font-serif text-[22px] font-semibold text-white">{calc.cupsPerDay}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-space text-[11px] text-[#555]">Cups per month</span>
            <span className="font-space text-[13px] font-semibold text-[#aaa]">{calc.cupsPerMonth}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-space text-[11px] text-[#555]">Cypher cost / month</span>
            <span className="font-space text-[13px] font-semibold text-[#00B18F]">AED {calc.cypherBeansMonthly.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Dual comparison panels */}
      <div className="flex flex-col gap-4">
        <ComparisonPanel
          label="Capsules"
          icon="💊"
          theirMonthly={calc.capsuleMonthly}
          cypherMonthly={calc.cypherBeansMonthly}
          monthlySaving={calc.savingVsCapsules}
          annualSaving={calc.annualVsCapsules}
          perCupHint={`Capsules: AED ${CAPSULE_PER_CUP}/cup · Cypher: AED ${cypherPerCup.toFixed(2)}/cup`}
        />
        <ComparisonPanel
          label="Regular Beans"
          icon="☕"
          theirMonthly={calc.beansMonthly}
          cypherMonthly={calc.cypherBeansMonthly}
          monthlySaving={calc.savingVsBeans}
          annualSaving={calc.annualVsBeans}
          perCupHint={`Regular beans: AED ${BEANS_PER_CUP}/cup · Cypher: AED ${cypherPerCup.toFixed(2)}/cup`}
        />
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-6 py-4">
          <p className="font-space text-[11px] text-[#555] leading-[1.7]">
            💡 These figures show <span className="text-white font-semibold">coffee-only savings</span> — no machine cost included. Your Cypher subscription also covers a world-class espresso machine and full maintenance. See the <em>Machine Advantage</em> tab to put a number on that too.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Tab 2: Machine Leasing Advantage ──────────────────────────────────────

function MachineLeasingTab() {
  const [machineId, setMachineId] = useState<'JL05' | 'JL10'>('JL05');
  const [months, setMonths] = useState(24);

  const machine = MACHINES.find(m => m.id === machineId)!;

  const calc = useMemo(() => {
    const capitalFree = machine.retail;
    const years = months / 12;
    const maintenanceSaved = Math.floor(MAINTENANCE_SERVICES_PER_YEAR * years) * MAINTENANCE_COST_PER_SERVICE;
    const totalAdvantage = capitalFree + maintenanceSaved;
    const effectiveMachineCostPerMonth = 0;
    return { capitalFree, maintenanceSaved, totalAdvantage, effectiveMachineCostPerMonth };
  }, [machine, months]);

  const animCapital = useCountUp(calc.capitalFree);
  const animMaintenance = useCountUp(calc.maintenanceSaved);
  const animTotal = useCountUp(calc.totalAdvantage);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      {/* Controls */}
      <div className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-8 flex flex-col gap-8">
        <div>
          <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#666] mb-3">
            Machine model
          </p>
          <div className="flex flex-col gap-3">
            {MACHINES.map(m => (
              <button
                key={m.id}
                onClick={() => setMachineId(m.id as 'JL05' | 'JL10')}
                className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl border transition-all text-left ${
                  machineId === m.id
                    ? 'bg-[#00B18F]/10 border-[#00B18F]'
                    : 'border-white/[0.1] hover:border-white/20'
                }`}
              >
                <div>
                  <div className={`font-space text-[13px] font-bold tracking-[.04em] ${machineId === m.id ? 'text-white' : 'text-[#aaa]'}`}>
                    {m.id}
                  </div>
                  <div className="font-space text-[11px] text-[#666] mt-0.5">{m.label.split('—')[1].trim()}</div>
                </div>
                <div className="text-right">
                  <div className={`font-serif text-[20px] font-semibold ${machineId === m.id ? 'text-[#00B18F]' : 'text-[#777]'}`}>
                    AED {m.retail.toLocaleString()}
                  </div>
                  <div className="font-space text-[10px] text-[#555] mt-0.5">retail value</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.06]" />

        <DurationSlider value={months} onChange={setMonths} />

        <div className="border-t border-white/[0.06]" />

        {/* 48-hr guarantee callout */}
        <div className="bg-[#00B18F]/5 border border-[#00B18F]/20 rounded-2xl px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="text-[24px] mt-0.5">⚡</span>
            <div>
              <p className="font-space text-[12px] font-bold text-[#00B18F] tracking-[.05em]">
                48-Hour Repair / Replacement Guarantee
              </p>
              <p className="font-space text-[11px] text-[#666] mt-1 leading-[1.6]">
                If your machine ever breaks down, Cypher repairs or replaces it within 48 hours — at zero cost to you. Typical out-of-warranty repair: AED 300–800.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Outputs */}
      <div className="flex flex-col gap-4">
        {/* Hero total advantage */}
        <div className="rounded-3xl p-8 relative overflow-hidden bg-gradient-to-br from-[#C8A96E]/10 to-[#C8A96E]/5 border border-[#C8A96E]/30">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full opacity-10 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, #C8A96E 0%, transparent 70%)' }} />
          <p className="font-space text-[11px] font-bold tracking-[.12em] uppercase text-[#C8A96E] mb-2">
            Total Machine Advantage over {months} months
          </p>
          <p className="font-serif font-semibold leading-none text-[56px] tabular-nums text-[#C8A96E]">
            {fmt(animTotal)}
          </p>
          <p className="font-space text-[13px] text-[#888] mt-3 leading-[1.5]">
            Capital kept free + maintenance costs Cypher absorbs for you.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <StatCard
            label="Capital Kept Free"
            value={fmt(animCapital)}
            sub={`${machine.id} retail — not tied up in hardware`}
            accent="gold"
          />
          <StatCard
            label="Maintenance Saved"
            value={fmt(animMaintenance)}
            sub={`${Math.floor((MAINTENANCE_SERVICES_PER_YEAR * months) / 12)} services × AED ${MAINTENANCE_COST_PER_SERVICE}`}
            accent="teal"
          />
        </div>

        {/* Machine cost per month — dramatic zero */}
        <div className="bg-[#00B18F]/5 border border-[#00B18F]/30 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="font-space text-[11px] font-bold tracking-[.1em] uppercase text-[#00B18F]">
              Effective Machine Cost / Month
            </p>
            <p className="font-space text-[11px] text-[#666] mt-1">
              The {machine.id} is loaned — you pay for coffee, not hardware.
            </p>
          </div>
          <div className="text-right">
            <div className="font-serif text-[52px] font-semibold text-[#00B18F] leading-none">AED 0</div>
            <div className="font-space text-[10px] text-[#666] mt-1">per month</div>
          </div>
        </div>

        {/* Investment comparison */}
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-6 py-4">
          <p className="font-space text-[11px] text-[#555] leading-[1.7]">
            💰 Keeping <span className="text-white font-semibold">{fmt(machine.retail)}</span> in your pocket instead of a machine purchase means you could invest it — at 5% annual return that's{' '}
            <span className="text-[#C8A96E] font-semibold">
              AED {Math.round(machine.retail * 0.05 * (months / 12)).toLocaleString()}
            </span>
            {' '}in interest over {months} months.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Tab 3: Year 1+ Value Timeline ─────────────────────────────────────────

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string | number;
  crossoverMonth: number | null;
}

function ChartTooltip({ active, payload, label, crossoverMonth }: ChartTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const month = Number(label);
  const isCrossover = crossoverMonth !== null && month === crossoverMonth;
  return (
    <div className="bg-[#1a1a1a] border border-white/[0.12] rounded-xl p-4 shadow-xl min-w-[180px]">
      <p className="font-space text-[11px] font-bold tracking-[.08em] uppercase text-[#555] mb-2">
        Month {label}
        {isCrossover && <span className="text-[#00B18F] ml-2">← Crossover!</span>}
      </p>
      {payload.map(entry => (
        <div key={entry.name} className="flex items-center justify-between gap-4 mb-1">
          <span className="font-space text-[11px]" style={{ color: entry.color }}>{entry.name}</span>
          <span className="font-space text-[12px] font-semibold text-white">
            AED {Math.round(entry.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

function Year1ValueTab() {
  const [planId, setPlanId] = useState('jl05-2kg');
  const [viewMonths, setViewMonths] = useState<12 | 24 | 36>(36);

  const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId)!;
  const machine = MACHINES.find(m => m.id === plan.machine)!;

  // Café value of beans: cups per month × average café price
  // Using average of espresso (AED 18) and cappuccino (AED 25) = AED 21.50
  const AVG_CAFE_PRICE = 21.5;
  const cupsPerMonth = plan.kg * CUPS_PER_KG;
  const beansCafeValuePerMonth = cupsPerMonth * AVG_CAFE_PRICE;

  const chartData = useMemo(() => {
    return Array.from({ length: viewMonths }, (_, i) => {
      const month = i + 1;
      const years = month / 12;
      const maintenanceCumulative = Math.floor(MAINTENANCE_SERVICES_PER_YEAR * years) * MAINTENANCE_COST_PER_SERVICE;
      const valueReceived = machine.retail + maintenanceCumulative + beansCafeValuePerMonth * month;
      const amountPaid = plan.price * month;
      return { month, valueReceived: Math.round(valueReceived), amountPaid: Math.round(amountPaid) };
    });
  }, [plan, machine, beansCafeValuePerMonth, viewMonths]);

  const crossoverMonth = useMemo(() => {
    const pt = chartData.find(d => d.valueReceived >= d.amountPaid);
    return pt ? pt.month : null;
  }, [chartData]);

  // Net advantage at milestones
  const milestones = [12, 24, 36].map(m => {
    const d = chartData[m - 1];
    return d ? { month: m, net: d.valueReceived - d.amountPaid } : null;
  }).filter(Boolean) as Array<{ month: number; net: number }>;

  const animNetAdv12 = useCountUp(milestones[0]?.net ?? 0);
  const animNetAdv24 = useCountUp(milestones[1]?.net ?? 0);
  const animNetAdv36 = useCountUp(milestones[2]?.net ?? 0);
  const animValues = [animNetAdv12, animNetAdv24, animNetAdv36];

  return (
    <div className="flex flex-col gap-8">
      {/* Controls row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Plan selector */}
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6">
          <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#666] mb-3">
            Subscription plan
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
                <div>{p.kg} kg/mo</div>
                <div className={`text-[13px] mt-0.5 ${planId === p.id ? 'text-white' : 'text-[#999]'}`}>
                  AED {p.price.toLocaleString()}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* View toggle + crossover callout */}
        <div className="flex flex-col gap-4">
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6">
            <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#666] mb-3">
              Timeline view
            </p>
            <div className="flex gap-2">
              {([12, 24, 36] as const).map(m => (
                <button
                  key={m}
                  onClick={() => setViewMonths(m)}
                  className={`flex-1 font-space text-[12px] font-semibold tracking-[.04em] py-2.5 rounded-xl border transition-all ${
                    viewMonths === m
                      ? 'bg-[#00B18F] border-[#00B18F] text-white'
                      : 'border-white/[0.1] text-[#888] hover:border-white/20'
                  }`}
                >
                  {m} mo
                </button>
              ))}
            </div>
          </div>

          {crossoverMonth !== null ? (
            <div className="bg-[#00B18F]/8 border border-[#00B18F]/30 rounded-2xl p-5 flex items-center gap-3">
              <span className="text-[28px]">🏆</span>
              <div>
                <p className="font-space text-[12px] font-bold text-[#00B18F] tracking-[.04em]">
                  Value crossover: Month {crossoverMonth}
                </p>
                <p className="font-space text-[11px] text-[#666] mt-0.5">
                  Cumulative value received exceeds total paid from month {crossoverMonth} onwards — permanently.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5">
              <p className="font-space text-[12px] text-[#666]">
                Value crossover occurs after the selected view window. Extend to 36 months to see it.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-6 md:p-8">
        <p className="font-space text-[11px] font-bold tracking-[.1em] uppercase text-[#555] mb-6">
          Cumulative Value Received vs Amount Paid · {viewMonths}-month view
        </p>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
            <XAxis
              dataKey="month"
              tick={{ fill: '#555', fontSize: 11, fontFamily: 'Space Grotesk' }}
              tickLine={false}
              axisLine={{ stroke: '#ffffff10' }}
              label={{ value: 'Month', position: 'insideBottom', offset: -2, fill: '#444', fontSize: 11 }}
            />
            <YAxis
              tick={{ fill: '#555', fontSize: 11, fontFamily: 'Space Grotesk' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
              width={40}
            />
            <Tooltip content={<ChartTooltip crossoverMonth={crossoverMonth} />} />
            <Legend
              wrapperStyle={{ fontFamily: 'Space Grotesk', fontSize: '11px', color: '#888', paddingTop: '16px' }}
            />
            {crossoverMonth !== null && crossoverMonth <= viewMonths && (
              <ReferenceLine
                x={crossoverMonth}
                stroke="#00B18F"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={{ value: `↑ M${crossoverMonth}`, position: 'top', fill: '#00B18F', fontSize: 11, fontFamily: 'Space Grotesk' }}
              />
            )}
            <Line
              type="monotone"
              dataKey="valueReceived"
              name="Value Received"
              stroke="#C8A96E"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#C8A96E', stroke: '#1a1a1a', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="amountPaid"
              name="Amount Paid"
              stroke="#00B18F"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#00B18F', stroke: '#1a1a1a', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="font-space text-[10px] text-[#444] mt-4">
          Value received = {machine.id} retail (AED {machine.retail.toLocaleString()}) + maintenance + {plan.kg} kg/mo beans valued at café price (AED {AVG_CAFE_PRICE}/cup avg). Amount paid = AED {plan.price.toLocaleString()}/mo subscription.
        </p>
      </div>

      {/* Milestone cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {milestones.map((m, i) => (
          <div
            key={m.month}
            className={`rounded-2xl p-6 border transition-all duration-300 ${
              m.net > 0
                ? 'bg-gradient-to-br from-[#C8A96E]/10 to-transparent border-[#C8A96E]/30'
                : 'bg-white/[0.03] border-white/[0.07]'
            }`}
          >
            <p className="font-space text-[10px] font-bold tracking-[.1em] uppercase text-[#666] mb-2">
              Net advantage at {m.month} months
            </p>
            <p className={`font-serif text-[32px] font-semibold leading-none tabular-nums transition-all duration-500 ${
              m.net > 0 ? 'text-[#C8A96E]' : 'text-[#888]'
            }`}>
              {m.net > 0 ? '+' : ''}{fmt(animValues[i])}
            </p>
            <p className="font-space text-[11px] text-[#555] mt-2">
              {m.net > 0
                ? `AED ${Math.round(m.net / m.month).toLocaleString()} advantage per month`
                : 'Value crossover not yet reached'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ROI Calculator Hub ─────────────────────────────────────────────────────

const TABS = [
  { id: 'coffee', label: 'Coffee Savings', icon: '☕' },
  { id: 'machine', label: 'Machine Advantage', icon: '⚙️' },
  { id: 'value', label: 'Year 1+ Value', icon: '📈' },
] as const;

type TabId = typeof TABS[number]['id'];

export default function ROICalculatorHub() {
  const [activeTab, setActiveTab] = useState<TabId>('coffee');

  return (
    <section id="roi-calculator" className="py-24 px-6 md:px-12 bg-[#0D0D0D] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00B18F 0%, transparent 70%)' }}
      />

      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-space text-[11px] font-bold tracking-[.14em] uppercase text-[#00B18F] mb-4">
            Your Investment. Your Returns.
          </p>
          <h2 className="font-serif text-[44px] md:text-[56px] font-semibold text-white leading-tight mb-4">
            The ROI <em className="text-[#C8A96E] italic">Hub</em>
          </h2>
          <p className="font-sans text-[16px] text-[#888] max-w-[560px] mx-auto leading-[1.7]">
            Three calculators. Three ways to see the value of a Cypher subscription — coffee savings, machine value, and long-term returns.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 bg-white/[0.04] border border-white/[0.08] rounded-2xl p-1.5 mb-10 max-w-[600px] mx-auto">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-space text-[12px] font-semibold tracking-[.04em] transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-[#00B18F] text-white shadow-lg'
                  : 'text-[#666] hover:text-[#aaa]'
              }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab label (mobile) */}
        <p className="sm:hidden text-center font-space text-[13px] font-semibold text-white mb-8">
          {TABS.find(t => t.id === activeTab)?.label}
        </p>

        {/* Tab content */}
        <div className="transition-all duration-300">
          {activeTab === 'coffee' && <CoffeeSavingsTab />}
          {activeTab === 'machine' && <MachineLeasingTab />}
          {activeTab === 'value' && <Year1ValueTab />}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://www.bycypher.com/collections/machines-coffee-subscription"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#00B18F] hover:bg-[#009478] text-white font-space text-[13px] font-bold tracking-[.08em] uppercase px-10 py-4 rounded-xl transition-colors"
          >
            Start Saving — Subscribe Now →
          </a>
        </div>

        {/* Footnote */}
        <p className="text-center font-space text-[11px] text-[#444] mt-8">
          Estimates based on 30 days/month. Café prices: espresso AED 18, cappuccino AED 25 (avg AED 21.50). Beans at AED 280/kg (Cypher subscription rate). Maintenance: 2 services/year at AED 150 each. Machine retail: JL05 AED 2,899 · JL10 AED 4,999.
        </p>
      </div>
    </section>
  );
}
