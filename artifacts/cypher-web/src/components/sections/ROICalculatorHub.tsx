import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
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
import ShareROIButton from '@/components/ROIShareButton';
import type { CoffeeSavingsResult, MachineLeasingResult, Year1ValueResult } from '@/components/ROIShareButton';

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
  { id: 'jl05-1kg', label: 'Everyday Specialist · 1 kg/mo', price: 506, machine: 'JL05', kg: 1 },
  { id: 'jl05-2kg', label: 'Everyday Specialist · 2 kg/mo', price: 786, machine: 'JL05', kg: 2 },
  { id: 'jl05-3kg', label: 'Everyday Specialist · 3 kg/mo', price: 1066, machine: 'JL05', kg: 3 },
  { id: 'jl10-1kg', label: "Connoisseur's Choice · 1 kg/mo", price: 681, machine: 'JL10', kg: 1 },
  { id: 'jl10-2kg', label: "Connoisseur's Choice · 2 kg/mo", price: 961, machine: 'JL10', kg: 2 },
  { id: 'jl10-3kg', label: "Connoisseur's Choice · 3 kg/mo", price: 1241, machine: 'JL10', kg: 3 },
];

const KG_OPTIONS = [1, 2, 3];

const MACHINE_SHORT_NAMES: Record<string, string> = {
  JL05: 'Everyday',
  JL10: 'Connoisseur',
};

const fmt = (n: number, decimals = 0) =>
  `AED ${Math.abs(n).toLocaleString('en-AE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;

// ─── URL helpers ────────────────────────────────────────────────────────────

function getSearchParams(): URLSearchParams {
  if (typeof window === 'undefined') return new URLSearchParams();
  return new URLSearchParams(window.location.search);
}

function buildShareUrl(params: Record<string, string>): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = 'roi-calculator';
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  return url.toString();
}

// ─── localStorage helpers ────────────────────────────────────────────────────

const LS_KEYS = {
  coffee: 'cypher_roi_coffee',
  machine: 'cypher_roi_machine',
  value: 'cypher_roi_value',
  shared: 'cypher_roi_shared',
} as const;

function lsGet<T>(key: string): T | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch { return null; }
}

function lsSet(key: string, value: unknown): void {
  try {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* ignore quota / private-mode errors */ }
}

function lsDel(key: string): void {
  try {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
  } catch { /* ignore */ }
}

// ─── Copy Link Button ───────────────────────────────────────────────────────

function CopyLinkButton({ getUrl }: { getUrl: () => string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setStatus('copied');
      setTimeout(() => setStatus('idle'), 2000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };
  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 font-space text-[12px] font-bold tracking-[.06em] uppercase px-6 py-3 rounded-xl border border-[#0D0D0D]/20 text-[#6B6860] hover:bg-[#0D0D0D]/[0.05] hover:border-[#0D0D0D]/30 hover:text-[#0D0D0D] transition-all duration-200"
    >
      {status === 'copied' ? '✓ Copied!' : status === 'error' ? 'Copy failed' : '🔗 Copy link'}
    </button>
  );
}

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
      <p className={`font-serif font-semibold leading-none transition-all duration-500 ${large ? 'text-[44px]' : 'text-[32px]'} ${valueColor}`}>
        {value}
      </p>
      {sub && <p className="font-space text-[12px] text-[#6B6B6B]">{sub}</p>}
    </div>
  );
}

// ─── Drink row (used by Coffee Savings tab) ────────────────────────────────

interface DrinkEntry {
  id: string;
  name: string;
  emoji: string;
  cupsPerDay: number;
  capsulePrice: number;
  beanPrice: number;
}

const EMOJI_OPTIONS = ['☕', '🥛', '🍵', '🧋', '🫖', '🍶'];

interface DrinkRowProps {
  drink: DrinkEntry;
  onUpdate: (id: string, updates: Partial<DrinkEntry>) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}

function DrinkRow({ drink, onUpdate, onRemove, canRemove }: DrinkRowProps) {
  const [showPrices, setShowPrices] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      {/* Top row: emoji picker + name input + cups count + remove */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {/* Emoji picker */}
          <div className="relative">
            <button
              onClick={() => setEmojiOpen(o => !o)}
              className="text-[20px] leading-none hover:opacity-70 transition-opacity"
              title="Change icon"
            >
              {drink.emoji}
            </button>
            {emojiOpen && (
              <div className="absolute top-full left-0 mt-1 z-20 flex gap-1 bg-white border border-[#0D0D0D]/[0.1] rounded-xl p-2 shadow-xl">
                {EMOJI_OPTIONS.map(e => (
                  <button
                    key={e}
                    onClick={() => { onUpdate(drink.id, { emoji: e }); setEmojiOpen(false); }}
                    className="text-[18px] hover:scale-125 transition-transform px-1"
                  >
                    {e}
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Editable name */}
          <input
            value={drink.name}
            onChange={e => onUpdate(drink.id, { name: e.target.value })}
            className="bg-transparent font-space text-[13px] font-medium text-[#3D3830] tracking-[.03em] flex-1 min-w-0 outline-none border-b border-transparent focus:border-[#0D0D0D]/30 transition-colors"
            placeholder="Drink name"
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-serif text-[26px] font-semibold text-[#0D0D0D] leading-none">
            {drink.cupsPerDay}
            <span className="font-space text-[12px] font-normal text-[#6B6B6B] ml-1">/day</span>
          </span>
          {canRemove && (
            <button
              onClick={() => onRemove(drink.id)}
              className="text-[#6B6B6B] hover:text-[#0D0D0D] text-[14px] w-5 h-5 flex items-center justify-center transition-colors"
              title="Remove drink"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Slider */}
      <input
        type="range"
        min={0}
        max={8}
        value={drink.cupsPerDay}
        onChange={e => onUpdate(drink.id, { cupsPerDay: Number(e.target.value) })}
        className="cypher-range w-full"
      />
      <div className="flex justify-between mb-0.5">
        {[0,1,2,3,4,5,6,7,8].map(i => (
          <span key={i} className={`font-space text-[12px] ${i === drink.cupsPerDay ? 'text-[#007A62] font-bold' : 'text-[#6B6B6B]'}`}>{i}</span>
        ))}
      </div>

      {/* Custom price toggle */}
      <button
        onClick={() => setShowPrices(s => !s)}
        className="self-start font-space text-[12px] text-[#6B6B6B] hover:text-[#0D0D0D] transition-colors"
      >
        {showPrices
          ? '▲ hide prices'
          : `▼ set prices · capsule AED ${drink.capsulePrice.toFixed(2)} · beans AED ${drink.beanPrice.toFixed(2)} per cup`}
      </button>

      {showPrices && (
        <div className="flex gap-3 pt-1">
          <label className="flex flex-col gap-1.5 flex-1">
            <span className="font-space text-[12px] font-semibold tracking-[.06em] uppercase text-[#6B6B6B]">
              💊 Capsule / pod
            </span>
            <div className="flex items-center gap-1.5 bg-[#F0ECE6] border border-[#0D0D0D]/[0.1] rounded-lg px-3 py-2 focus-within:border-[#231712] transition-colors">
              <span className="font-space text-[12px] text-[#6B6B6B]">AED</span>
              <input
                type="number"
                step="0.10"
                min="0.10"
                max="100"
                value={drink.capsulePrice}
                onChange={e => onUpdate(drink.id, { capsulePrice: Math.max(0.1, Number(e.target.value)) })}
                className="bg-transparent font-space text-[13px] text-[#0D0D0D] w-full outline-none"
              />
              <span className="font-space text-[12px] text-[#6B6B6B]">/cup</span>
            </div>
          </label>
          <label className="flex flex-col gap-1.5 flex-1">
            <span className="font-space text-[12px] font-semibold tracking-[.06em] uppercase text-[#6B6B6B]">
              ☕ Home beans
            </span>
            <div className="flex items-center gap-1.5 bg-[#F0ECE6] border border-[#0D0D0D]/[0.1] rounded-lg px-3 py-2 focus-within:border-[#231712] transition-colors">
              <span className="font-space text-[12px] text-[#6B6B6B]">AED</span>
              <input
                type="number"
                step="0.10"
                min="0.10"
                max="100"
                value={drink.beanPrice}
                onChange={e => onUpdate(drink.id, { beanPrice: Math.max(0.1, Number(e.target.value)) })}
                className="bg-transparent font-space text-[13px] text-[#0D0D0D] w-full outline-none"
              />
              <span className="font-space text-[12px] text-[#6B6B6B]">/cup</span>
            </div>
          </label>
        </div>
      )}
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
        <span className="font-space text-[13px] font-medium text-[#3D3830] tracking-[.03em]">
          📅 Subscription duration
        </span>
        <span className="font-serif text-[26px] font-semibold text-[#0D0D0D] leading-none">
          {value}
          <span className="font-space text-[12px] font-normal text-[#6B6B6B] ml-1">months</span>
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
          <span key={m} className={`font-space text-[12px] ${m === value ? 'text-[#007A62] font-bold' : 'text-[#6B6B6B]'}`}>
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
    <div className={`rounded-2xl p-6 border flex flex-col gap-4 transition-all duration-300 shadow-sm ${
      isPositive
        ? 'bg-gradient-to-br from-[#FBF6EC] to-white border-[#C8A96E]/30'
        : 'bg-white border-[#0D0D0D]/[0.08]'
    }`}>
      {/* Header */}
      <div className="flex items-center gap-2">
        <span className="text-[20px]">{icon}</span>
        <p className="font-space text-[12px] font-bold tracking-[.08em] uppercase text-[#6B6B6B]">
          vs {label}
        </p>
      </div>

      {/* Annual saving — hero number */}
      <div>
        <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#6B6B6B] mb-1">
          Annual Saving
        </p>
        <p className={`font-serif font-semibold leading-none text-[48px] tabular-nums ${isPositive ? 'text-[#8A6828]' : 'text-[#0D0D0D]'}`}>
          {isPositive ? '+' : ''}{fmt(animAnnual)}
        </p>
      </div>

      <div className="border-t border-[#0D0D0D]/[0.08]" />

      {/* Monthly breakdown */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-space text-[12px] text-[#6B6B6B]">{label}</span>
          <span className="font-space text-[13px] font-semibold text-[#555] tabular-nums">{fmt(animTheir)}<span className="text-[12px] text-[#6B6B6B] ml-1">/mo</span></span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-space text-[12px] text-[#007A62]">Cypher Beans</span>
          <span className="font-space text-[13px] font-semibold text-[#007A62] tabular-nums">{fmt(animCypher)}<span className="text-[12px] text-[#007A62] ml-1">/mo</span></span>
        </div>
        <div className="h-px bg-[#0D0D0D]/[0.06] my-0.5" />
        <div className="flex items-center justify-between">
          <span className="font-space text-[12px] font-semibold text-[#555]">Monthly saving</span>
          <span className={`font-space text-[14px] font-bold tabular-nums ${isPositive ? 'text-[#8A6828]' : 'text-[#0D0D0D]'}`}>
            {isPositive ? '+' : ''}{fmt(animMonthly)}
          </span>
        </div>
      </div>

      <p className="font-space text-[12px] text-[#6B6B6B] leading-[1.6]">{perCupHint}</p>
    </div>
  );
}

const DEFAULT_DRINKS: DrinkEntry[] = [
  { id: 'esp', name: 'Espresso', emoji: '☕', cupsPerDay: 2, capsulePrice: 3.70, beanPrice: 3.25 },
  { id: 'cap', name: 'Cappuccino / Latte', emoji: '🥛', cupsPerDay: 1, capsulePrice: 3.70, beanPrice: 3.25 },
];

function CoffeeSavingsTab({ sharedKg, onKgChange }: { sharedKg: number; onKgChange: (kg: number) => void }) {
  const [drinks, setDrinks] = useState<DrinkEntry[]>(() => {
    // 1. URL params (shared link takes priority)
    const raw = getSearchParams().get('drinks');
    if (raw) {
      try {
        const parsed = JSON.parse(decodeURIComponent(raw));
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((d, i) => ({
            id: `url-${i}`,
            name: String(d.n ?? 'Drink'),
            emoji: (EMOJI_OPTIONS as string[]).includes(d.e) ? d.e : '☕',
            cupsPerDay: Math.max(0, Math.min(8, Number(d.c ?? 1))),
            capsulePrice: Math.max(0, Number(d.cp ?? CAPSULE_PER_CUP)),
            beanPrice: Math.max(0, Number(d.bp ?? BEANS_PER_CUP)),
          }));
        }
      } catch { /* ignore malformed params */ }
    }
    // 2. localStorage
    const saved = lsGet<{ drinks: DrinkEntry[] }>(LS_KEYS.coffee);
    if (saved?.drinks && Array.isArray(saved.drinks) && saved.drinks.length > 0) return saved.drinks;
    // 3. defaults
    return DEFAULT_DRINKS;
  });
  const skipPersistRef = useRef(false);
  useEffect(() => {
    if (skipPersistRef.current) { skipPersistRef.current = false; return; }
    lsSet(LS_KEYS.coffee, { drinks, kg: sharedKg });
  }, [drinks, sharedKg]);

  const handleReset = () => {
    lsDel(LS_KEYS.coffee);
    skipPersistRef.current = true;
    setDrinks(DEFAULT_DRINKS);
    onKgChange(2);
  };

  const updateDrink = (id: string, updates: Partial<DrinkEntry>) =>
    setDrinks(ds => ds.map(d => d.id === id ? { ...d, ...updates } : d));

  const removeDrink = (id: string) =>
    setDrinks(ds => ds.filter(d => d.id !== id));

  const addDrink = () =>
    setDrinks(ds => [...ds, {
      id: `${Date.now()}`,
      name: 'Custom Drink',
      emoji: '🍵',
      cupsPerDay: 1,
      capsulePrice: CAPSULE_PER_CUP,
      beanPrice: BEANS_PER_CUP,
    }]);

  const calc = useMemo(() => {
    const totalCupsPerDay = drinks.reduce((s, d) => s + d.cupsPerDay, 0);
    const capsuleMonthly = drinks.reduce((s, d) => s + d.cupsPerDay * 30 * d.capsulePrice, 0);
    const beansMonthly = drinks.reduce((s, d) => s + d.cupsPerDay * 30 * d.beanPrice, 0);
    const cypherBeansMonthly = sharedKg * CYPHER_BEAN_COST_PER_KG;
    const savingVsCapsules = capsuleMonthly - cypherBeansMonthly;
    const savingVsBeans = beansMonthly - cypherBeansMonthly;
    return {
      totalCupsPerDay,
      cupsPerMonth: totalCupsPerDay * 30,
      capsuleMonthly,
      beansMonthly,
      cypherBeansMonthly,
      savingVsCapsules,
      annualVsCapsules: savingVsCapsules * 12,
      savingVsBeans,
      annualVsBeans: savingVsBeans * 12,
    };
  }, [drinks, sharedKg]);

  const cypherPerCup = CYPHER_BEAN_COST_PER_KG / CUPS_PER_KG;

  // Weighted average prices for the hint labels
  const avgCapsulePerCup = calc.totalCupsPerDay > 0
    ? drinks.reduce((s, d) => s + d.cupsPerDay * d.capsulePrice, 0) / calc.totalCupsPerDay
    : CAPSULE_PER_CUP;
  const avgBeanPerCup = calc.totalCupsPerDay > 0
    ? drinks.reduce((s, d) => s + d.cupsPerDay * d.beanPrice, 0) / calc.totalCupsPerDay
    : BEANS_PER_CUP;

  const shareResult: CoffeeSavingsResult = {
    kind: 'coffee',
    annualSaving: calc.annualVsCapsules,
    monthlySaving: calc.savingVsCapsules,
    currentMonthly: calc.capsuleMonthly,
    cypherMonthly: calc.cypherBeansMonthly,
    cupsPerDay: calc.totalCupsPerDay,
    method: 'Capsules',
    kgPerMonth: sharedKg,
  };

  const getCoffeeUrl = useCallback(() => {
    const compact = drinks.map(d => ({ n: d.name, e: d.emoji, c: d.cupsPerDay, cp: d.capsulePrice, bp: d.beanPrice }));
    return buildShareUrl({ tab: 'coffee', kg: String(sharedKg), drinks: encodeURIComponent(JSON.stringify(compact)) });
  }, [drinks, sharedKg]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      {/* Controls */}
      <div className="bg-white border border-[#0D0D0D]/[0.08] rounded-3xl p-8 flex flex-col gap-8 shadow-sm">

        {/* Drink rows */}
        <div className="flex flex-col gap-6">
          {drinks.map((drink, i) => (
            <div key={drink.id}>
              {i > 0 && <div className="border-t border-[#0D0D0D]/[0.06] mb-6" />}
              <DrinkRow
                drink={drink}
                onUpdate={updateDrink}
                onRemove={removeDrink}
                canRemove={drinks.length > 1}
              />
            </div>
          ))}

          {/* Add drink */}
          <button
            onClick={addDrink}
            className="flex items-center justify-center gap-2 font-space text-[12px] font-semibold tracking-[.06em] uppercase text-[#6B6B6B] hover:text-[#231712] border border-dashed border-[#0D0D0D]/20 hover:border-[#231712]/40 rounded-xl py-3 transition-all"
          >
            <span className="text-[16px] leading-none">+</span> Add another drink
          </button>
        </div>

        <div className="border-t border-[#0D0D0D]/[0.08]" />

        {/* Cypher bean tier */}
        <div>
          <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#555] mb-3">
            Cypher bean tier
          </p>
          <div className="flex gap-3">
            {KG_OPTIONS.map(k => (
              <button
                key={k}
                onClick={() => onKgChange(k)}
                className={`flex-1 font-space text-[12px] font-semibold tracking-[.04em] px-3 py-3 rounded-xl border transition-all text-center ${
                  sharedKg === k
                    ? 'bg-[#231712]/[0.06] border-[#231712] text-[#0D0D0D]'
                    : 'border-[#0D0D0D]/15 text-[#555] hover:border-[#0D0D0D]/35'
                }`}
              >
                <div className={`text-[11px] font-bold tracking-[.08em] uppercase mb-0.5 ${sharedKg === k ? 'text-[#007A62]' : 'text-[#6B6B6B]'}`}>
                  Beans
                </div>
                <div>{k} kg/mo</div>
                <div className={`text-[13px] mt-0.5 ${sharedKg === k ? 'text-[#0D0D0D]' : 'text-[#6B6B6B]'}`}>
                  AED {(k * CYPHER_BEAN_COST_PER_KG).toLocaleString()}/mo
                </div>
              </button>
            ))}
          </div>
          <p className="font-space text-[12px] text-[#6B6B6B] mt-2">
            {sharedKg} kg ≈ {(sharedKg * CUPS_PER_KG).toLocaleString()} cups · AED {cypherPerCup.toFixed(2)}/cup · beans only, machine not included
          </p>
        </div>

        <div className="border-t border-[#0D0D0D]/[0.08]" />

        {/* Live summary */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-space text-[12px] text-[#6B6B6B]">Total cups / day</span>
            <span className="font-serif text-[22px] font-semibold text-[#0D0D0D] leading-none">{calc.totalCupsPerDay}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-space text-[12px] text-[#6B6B6B]">Total cups / month</span>
            <span className="font-space text-[13px] font-semibold text-[#555]">{calc.cupsPerMonth}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-space text-[12px] text-[#6B6B6B]">Cypher cost / month</span>
            <span className="font-space text-[13px] font-semibold text-[#007A62]">AED {calc.cypherBeansMonthly.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleReset}
            className="font-space text-[12px] text-[#6B6B6B] hover:text-[#0D0D0D] transition-colors underline underline-offset-2"
          >
            Reset to defaults
          </button>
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
          perCupHint={`Avg capsule price: AED ${avgCapsulePerCup.toFixed(2)}/cup · Cypher: AED ${cypherPerCup.toFixed(2)}/cup`}
        />
        <ComparisonPanel
          label="Regular Beans"
          icon="☕"
          theirMonthly={calc.beansMonthly}
          cypherMonthly={calc.cypherBeansMonthly}
          monthlySaving={calc.savingVsBeans}
          annualSaving={calc.annualVsBeans}
          perCupHint={`Avg bean price: AED ${avgBeanPerCup.toFixed(2)}/cup · Cypher: AED ${cypherPerCup.toFixed(2)}/cup`}
        />
        <div className="bg-[#F0ECE6] border border-[#0D0D0D]/[0.08] rounded-2xl px-6 py-4">
          <p className="font-space text-[12px] text-[#555] leading-[1.7]">
            💡 These figures show <span className="text-[#0D0D0D] font-semibold">coffee-only savings</span> — no machine cost included. Your Cypher subscription also covers a world-class espresso machine and full maintenance. See the <em>Machine Advantage</em> tab to put a number on that too.
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <CopyLinkButton getUrl={getCoffeeUrl} />
          <ShareROIButton result={shareResult} />
        </div>
      </div>
    </div>
  );
}

// ─── Tab 2: Machine Leasing Advantage ──────────────────────────────────────

function MachineLeasingTab({ sharedMachineId, onMachineChange }: { sharedMachineId: 'JL05' | 'JL10'; onMachineChange: (id: 'JL05' | 'JL10') => void }) {
  const [months, setMonths] = useState(() => {
    // 1. URL params
    const urlMonths = Number(getSearchParams().get('months'));
    if ([6, 12, 18, 24, 30, 36].includes(urlMonths)) return urlMonths;
    // 2. localStorage
    const saved = lsGet<{ months: number }>(LS_KEYS.machine);
    if (saved?.months != null && [6, 12, 18, 24, 30, 36].includes(saved.months)) return saved.months;
    // 3. default
    return 24;
  });

  const skipPersistRef = useRef(false);
  useEffect(() => {
    if (skipPersistRef.current) { skipPersistRef.current = false; return; }
    lsSet(LS_KEYS.machine, { machineId: sharedMachineId, months });
  }, [sharedMachineId, months]);

  const handleReset = () => {
    lsDel(LS_KEYS.machine);
    skipPersistRef.current = true;
    onMachineChange('JL05');
    setMonths(24);
  };

  const machine = MACHINES.find(m => m.id === sharedMachineId)!;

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

  const shareResult: MachineLeasingResult = {
    kind: 'machine',
    machineId: machine.id,
    machineLabel: machine.label,
    months,
    capitalFree: calc.capitalFree,
    maintenanceSaved: calc.maintenanceSaved,
    totalAdvantage: calc.totalAdvantage,
  };

  const getMachineUrl = useCallback(
    () => buildShareUrl({ tab: 'machine', machine: sharedMachineId, months: String(months) }),
    [sharedMachineId, months],
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      {/* Controls */}
      <div className="bg-white border border-[#0D0D0D]/[0.08] rounded-3xl p-8 flex flex-col gap-8 shadow-sm">
        <div>
          <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#555] mb-3">
            Machine model
          </p>
          <div className="flex flex-col gap-3">
            {MACHINES.map(m => (
              <button
                key={m.id}
                onClick={() => onMachineChange(m.id as 'JL05' | 'JL10')}
                className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl border transition-all text-left ${
                  sharedMachineId === m.id
                    ? 'bg-[#231712]/[0.06] border-[#231712]'
                    : 'border-[#0D0D0D]/15 hover:border-[#0D0D0D]/35'
                }`}
              >
                <div>
                  <div className={`font-space text-[13px] font-bold tracking-[.04em] ${sharedMachineId === m.id ? 'text-[#0D0D0D]' : 'text-[#555]'}`}>
                    {m.id}
                  </div>
                  <div className="font-space text-[12px] text-[#6B6B6B] mt-0.5">{m.label.split('—')[1].trim()}</div>
                </div>
                <div className="text-right">
                  <div className={`font-serif text-[20px] font-semibold ${sharedMachineId === m.id ? 'text-[#007A62]' : 'text-[#555]'}`}>
                    AED {m.retail.toLocaleString()}
                  </div>
                  <div className="font-space text-[12px] text-[#6B6B6B] mt-0.5">retail value</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-[#0D0D0D]/[0.08]" />

        <DurationSlider value={months} onChange={setMonths} />

        <div className="border-t border-[#0D0D0D]/[0.08]" />

        {/* 48-hr guarantee callout */}
        <div className="bg-[#00B18F]/[0.1] border border-[#007A62]/25 rounded-2xl px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="text-[24px] mt-0.5">⚡</span>
            <div>
              <p className="font-space text-[13px] font-bold text-[#007A62] tracking-[.04em]">
                48-Hour Repair / Replacement Guarantee
              </p>
              <p className="font-space text-[12px] text-[#555] mt-1 leading-[1.6]">
                If your machine ever breaks down, Cypher repairs or replaces it within 48 hours — at zero cost to you. Typical out-of-warranty repair: AED 300–800.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleReset}
            className="font-space text-[12px] text-[#6B6B6B] hover:text-[#0D0D0D] transition-colors underline underline-offset-2"
          >
            Reset to defaults
          </button>
        </div>
      </div>

      {/* Outputs */}
      <div className="flex flex-col gap-4">
        {/* Hero total advantage */}
        <div className="rounded-3xl p-8 relative overflow-hidden bg-gradient-to-br from-[#FBF6EC] to-white border border-[#C8A96E]/40 shadow-sm">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, #C8A96E 0%, transparent 70%)' }} />
          <p className="font-space text-[12px] font-bold tracking-[.12em] uppercase text-[#8A6828] mb-2">
            Total Machine Advantage over {months} months
          </p>
          <p className="font-serif font-semibold leading-none text-[56px] tabular-nums text-[#8A6828]">
            {fmt(animTotal)}
          </p>
          <p className="font-space text-[13px] text-[#555] mt-3 leading-[1.5]">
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
        <div className="bg-[#00B18F]/[0.1] border border-[#007A62]/30 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="font-space text-[12px] font-bold tracking-[.08em] uppercase text-[#007A62]">
              Effective Machine Cost / Month
            </p>
            <p className="font-space text-[12px] text-[#555] mt-1">
              The {machine.id} is loaned — you pay for coffee, not hardware.
            </p>
          </div>
          <div className="text-right">
            <div className="font-serif text-[52px] font-semibold text-[#007A62] leading-none">AED 0</div>
            <div className="font-space text-[12px] text-[#555] mt-1">per month</div>
          </div>
        </div>

        {/* Investment comparison */}
        <div className="bg-[#F0ECE6] border border-[#0D0D0D]/[0.08] rounded-2xl px-6 py-4">
          <p className="font-space text-[12px] text-[#555] leading-[1.7]">
            💰 Keeping <span className="text-[#0D0D0D] font-semibold">{fmt(machine.retail)}</span> in your pocket instead of a machine purchase means you could invest it — at 5% annual return that's{' '}
            <span className="text-[#8A6828] font-semibold">
              AED {Math.round(machine.retail * 0.05 * (months / 12)).toLocaleString()}
            </span>
            {' '}in interest over {months} months.
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <CopyLinkButton getUrl={getMachineUrl} />
          <ShareROIButton result={shareResult} />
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
    <div className="bg-white border border-[#0D0D0D]/[0.12] rounded-xl p-4 shadow-lg min-w-[180px]">
      <p className="font-space text-[11px] font-bold tracking-[.08em] uppercase text-[#888] mb-2">
        Month {label}
        {isCrossover && <span className="text-[#00B18F] ml-2">← Crossover!</span>}
      </p>
      {payload.map(entry => (
        <div key={entry.name} className="flex items-center justify-between gap-4 mb-1">
          <span className="font-space text-[11px]" style={{ color: entry.color }}>{entry.name}</span>
          <span className="font-space text-[12px] font-semibold text-[#0D0D0D]">
            AED {Math.round(entry.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

function Year1ValueTab({
  sharedKg,
  sharedMachineId,
  onPlanChange,
}: {
  sharedKg: number;
  sharedMachineId: 'JL05' | 'JL10';
  onPlanChange: (kg: number, machineId: 'JL05' | 'JL10') => void;
}) {
  const planId = `${sharedMachineId.toLowerCase()}-${sharedKg}kg`;

  const [viewMonths, setViewMonths] = useState<12 | 24 | 36>(() => {
    // 1. URL params
    const urlView = Number(getSearchParams().get('view'));
    if (([12, 24, 36] as number[]).includes(urlView)) return urlView as 12 | 24 | 36;
    // 2. localStorage
    const saved = lsGet<{ viewMonths: number }>(LS_KEYS.value);
    if (saved?.viewMonths != null && ([12, 24, 36] as number[]).includes(saved.viewMonths)) return saved.viewMonths as 12 | 24 | 36;
    // 3. default
    return 36;
  });

  const skipPersistRef = useRef(false);
  useEffect(() => {
    if (skipPersistRef.current) { skipPersistRef.current = false; return; }
    lsSet(LS_KEYS.value, { planId, viewMonths });
  }, [planId, viewMonths]);

  const handleReset = () => {
    lsDel(LS_KEYS.value);
    skipPersistRef.current = true;
    onPlanChange(2, 'JL05');
    setViewMonths(36);
  };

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

  const shareResult: Year1ValueResult = {
    kind: 'value',
    planLabel: plan.label,
    planPrice: plan.price,
    kgPerMonth: plan.kg,
    crossoverMonth,
    netAt12: milestones[0]?.net ?? 0,
    netAt24: milestones[1]?.net ?? 0,
    netAt36: milestones[2]?.net ?? 0,
  };

  const getValueUrl = useCallback(
    () => buildShareUrl({ tab: 'value', plan: planId, view: String(viewMonths) }),
    [planId, viewMonths],
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Controls row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Plan selector */}
        <div className="bg-white border border-[#0D0D0D]/[0.08] rounded-2xl p-6 shadow-sm">
          <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#555] mb-3">
            Subscription plan
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SUBSCRIPTION_PLANS.map(p => (
              <button
                key={p.id}
                onClick={() => onPlanChange(p.kg, p.machine as 'JL05' | 'JL10')}
                className={`font-space text-[12px] font-semibold tracking-[.04em] px-3 py-3 rounded-xl border transition-all text-left ${
                  planId === p.id
                    ? 'bg-[#231712]/[0.06] border-[#231712] text-[#0D0D0D]'
                    : 'border-[#0D0D0D]/15 text-[#555] hover:border-[#0D0D0D]/35'
                }`}
              >
                <div className={`text-[11px] font-bold tracking-[.08em] uppercase mb-0.5 ${planId === p.id ? 'text-[#007A62]' : 'text-[#6B6B6B]'}`}>
                  {MACHINE_SHORT_NAMES[p.machine] ?? p.machine}
                </div>
                <div>{p.kg} kg/mo</div>
                <div className={`text-[13px] mt-0.5 ${planId === p.id ? 'text-[#0D0D0D]' : 'text-[#6B6B6B]'}`}>
                  AED {p.price.toLocaleString()}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* View toggle + crossover callout */}
        <div className="flex flex-col gap-4">
          <div className="bg-white border border-[#0D0D0D]/[0.08] rounded-2xl p-6 shadow-sm">
            <p className="font-space text-[12px] font-semibold tracking-[.08em] uppercase text-[#555] mb-3">
              Timeline view
            </p>
            <div className="flex gap-2">
              {([12, 24, 36] as const).map(m => (
                <button
                  key={m}
                  onClick={() => setViewMonths(m)}
                  className={`flex-1 font-space text-[12px] font-semibold tracking-[.04em] py-2.5 rounded-xl border transition-all ${
                    viewMonths === m
                      ? 'bg-[#231712] border-[#231712] text-white'
                      : 'border-[#0D0D0D]/15 text-[#555] hover:border-[#0D0D0D]/35'
                  }`}
                >
                  {m} mo
                </button>
              ))}
            </div>
          </div>

          {crossoverMonth !== null ? (
            <div className="bg-[#00B18F]/[0.1] border border-[#007A62]/30 rounded-2xl p-5 flex items-center gap-3">
              <span className="text-[28px]">🏆</span>
              <div>
                <p className="font-space text-[13px] font-bold text-[#007A62] tracking-[.04em]">
                  Value crossover: Month {crossoverMonth}
                </p>
                <p className="font-space text-[12px] text-[#555] mt-0.5">
                  Cumulative value received exceeds total paid from month {crossoverMonth} onwards — permanently.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-[#F0ECE6] border border-[#0D0D0D]/[0.08] rounded-2xl p-5">
              <p className="font-space text-[12px] text-[#555]">
                Value crossover occurs after the selected view window. Extend to 36 months to see it.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end -mt-4">
        <button
          onClick={handleReset}
          className="font-space text-[12px] text-[#6B6B6B] hover:text-[#0D0D0D] transition-colors underline underline-offset-2"
        >
          Reset to defaults
        </button>
      </div>

      {/* Chart */}
      <div className="bg-white border border-[#0D0D0D]/[0.08] rounded-3xl p-6 md:p-8 shadow-sm">
        <p className="font-space text-[12px] font-bold tracking-[.08em] uppercase text-[#6B6B6B] mb-6">
          Cumulative Value Received vs Amount Paid · {viewMonths}-month view
        </p>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#0D0D0D10" />
            <XAxis
              dataKey="month"
              tick={{ fill: '#6B6B6B', fontSize: 12, fontFamily: 'Assistant' }}
              tickLine={false}
              axisLine={{ stroke: '#0D0D0D10' }}
              label={{ value: 'Month', position: 'insideBottom', offset: -2, fill: '#6B6B6B', fontSize: 12, fontFamily: 'Assistant' }}
            />
            <YAxis
              tick={{ fill: '#6B6B6B', fontSize: 12, fontFamily: 'Assistant' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
              width={40}
            />
            <Tooltip content={<ChartTooltip crossoverMonth={crossoverMonth} />} />
            <Legend
              wrapperStyle={{ fontFamily: 'Assistant', fontSize: '12px', color: '#555', paddingTop: '16px' }}
            />
            {crossoverMonth !== null && crossoverMonth <= viewMonths && (
              <ReferenceLine
                x={crossoverMonth}
                stroke="#007A62"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={{ value: `↑ M${crossoverMonth}`, position: 'top', fill: '#007A62', fontSize: 12, fontFamily: 'Assistant' }}
              />
            )}
            <Line
              type="monotone"
              dataKey="valueReceived"
              name="Value Received"
              stroke="#C8A96E"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#C8A96E', stroke: '#F7F4EF', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="amountPaid"
              name="Amount Paid"
              stroke="#00B18F"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#00B18F', stroke: '#F7F4EF', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="font-space text-[12px] text-[#6B6B6B] mt-4">
          Value received = {machine.id} retail (AED {machine.retail.toLocaleString()}) + maintenance + {plan.kg} kg/mo beans valued at café price (AED {AVG_CAFE_PRICE}/cup avg). Amount paid = AED {plan.price.toLocaleString()}/mo subscription.
        </p>
      </div>

      {/* Milestone cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {milestones.map((m, i) => (
          <div
            key={m.month}
            className={`rounded-2xl p-6 border transition-all duration-300 shadow-sm ${
              m.net > 0
                ? 'bg-gradient-to-br from-[#FBF6EC] to-white border-[#C8A96E]/40'
                : 'bg-white border-[#0D0D0D]/[0.08]'
            }`}
          >
            <p className="font-space text-[12px] font-bold tracking-[.08em] uppercase text-[#6B6B6B] mb-2">
              Net advantage at {m.month} months
            </p>
            <p className={`font-serif text-[32px] font-semibold leading-none tabular-nums transition-all duration-500 ${
              m.net > 0 ? 'text-[#8A6828]' : 'text-[#0D0D0D]'
            }`}>
              {m.net > 0 ? '+' : ''}{fmt(animValues[i])}
            </p>
            <p className="font-space text-[12px] text-[#6B6B6B] mt-2">
              {m.net > 0
                ? `AED ${Math.round(m.net / m.month).toLocaleString()} advantage per month`
                : 'Value crossover not yet reached'}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-3">
        <CopyLinkButton getUrl={getValueUrl} />
        <ShareROIButton result={shareResult} />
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
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    const t = getSearchParams().get('tab');
    return (TABS.some(tab => tab.id === t) ? t : 'coffee') as TabId;
  });

  // ── Shared cross-tab state: kg tier & machine model ──────────────────────
  const [sharedKg, setSharedKg] = useState<number>(() => {
    const v = Number(getSearchParams().get('kg'));
    if (KG_OPTIONS.includes(v)) return v;
    const shared = lsGet<{ kg?: number }>(LS_KEYS.shared);
    if (shared?.kg != null && KG_OPTIONS.includes(shared.kg)) return shared.kg;
    const coffee = lsGet<{ kg?: number }>(LS_KEYS.coffee);
    if (coffee?.kg != null && KG_OPTIONS.includes(coffee.kg)) return coffee.kg;
    return 2;
  });
  const [sharedMachineId, setSharedMachineId] = useState<'JL05' | 'JL10'>(() => {
    const v = getSearchParams().get('machine');
    if (v === 'JL05' || v === 'JL10') return v;
    const shared = lsGet<{ machineId?: string }>(LS_KEYS.shared);
    if (shared?.machineId === 'JL05' || shared?.machineId === 'JL10') return shared.machineId;
    const machine = lsGet<{ machineId?: string }>(LS_KEYS.machine);
    if (machine?.machineId === 'JL05' || machine?.machineId === 'JL10') return machine.machineId;
    return 'JL05';
  });
  useEffect(() => {
    lsSet(LS_KEYS.shared, { kg: sharedKg, machineId: sharedMachineId });
  }, [sharedKg, sharedMachineId]);

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', tab);
      window.history.replaceState(null, '', url.toString());
    }
  }, []);

  return (
    <section id="roi-calculator" className="py-24 px-6 md:px-12 bg-[#F7F4EF] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00B18F 0%, transparent 70%)' }}
      />

      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-space text-[12px] font-bold tracking-[.14em] uppercase text-[#007A62] mb-4">
            Your Investment. Your Returns.
          </p>
          <h2 className="font-serif text-[44px] md:text-[56px] font-bold text-[#0D0D0D] leading-tight mb-4">
            The ROI <em className="text-[#8A6828] italic">Hub</em>
          </h2>
          <p className="font-sans text-[16px] text-[#555] max-w-[560px] mx-auto leading-[1.7]">
            Three calculators. Three ways to see the value of a Cypher subscription — coffee savings, machine value, and long-term returns.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 bg-white border border-[#0D0D0D]/[0.08] rounded-2xl p-1.5 mb-10 max-w-[600px] mx-auto shadow-sm">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-space text-[12px] font-semibold tracking-[.04em] transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-[#231712] text-white shadow-lg'
                  : 'text-[#6B6B6B] hover:text-[#0D0D0D]'
              }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab label (mobile) */}
        <p className="sm:hidden text-center font-space text-[13px] font-semibold text-[#0D0D0D] mb-8">
          {TABS.find(t => t.id === activeTab)?.label}
        </p>

        {/* Tab content */}
        <div className="transition-all duration-300">
          {activeTab === 'coffee' && (
            <CoffeeSavingsTab sharedKg={sharedKg} onKgChange={setSharedKg} />
          )}
          {activeTab === 'machine' && (
            <MachineLeasingTab sharedMachineId={sharedMachineId} onMachineChange={setSharedMachineId} />
          )}
          {activeTab === 'value' && (
            <Year1ValueTab
              sharedKg={sharedKg}
              sharedMachineId={sharedMachineId}
              onPlanChange={(kg, mid) => { setSharedKg(kg); setSharedMachineId(mid); }}
            />
          )}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://www.bycypher.com/collections/machines-coffee-subscription"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#231712] hover:bg-[#3A271F] text-white font-space text-[13px] font-bold tracking-[.08em] uppercase px-10 py-4 rounded-xl transition-colors"
          >
            Start Saving — Subscribe Now →
          </a>
        </div>

        {/* Footnote */}
        <p className="text-center font-space text-[12px] text-[#6B6B6B] mt-8">
          Estimates based on 30 days/month. Café prices: espresso AED 18, cappuccino AED 25 (avg AED 21.50). Beans at AED 280/kg (Cypher subscription rate). Maintenance: 2 services/year at AED 150 each. Machine retail: JL05 AED 2,899 · JL10 AED 4,999.
        </p>
      </div>
    </section>
  );
}
