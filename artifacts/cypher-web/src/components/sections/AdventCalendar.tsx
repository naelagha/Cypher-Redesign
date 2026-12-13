import { useEffect, useState } from 'react';
import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { SparkleMark } from '@/components/PrintAccents';

/**
 * "The Cypher Advent" — the brand's real December ritual: a new coffee behind
 * every door. An interactive, seasonal beat. Doors up to today are live; future
 * doors stay sealed. Opened doors are remembered per-viewer (localStorage, guarded).
 * Reduced-motion safe. Rewards here are representative placeholders.
 */

type Reward = { kind: 'coffee' | 'perk' | 'tip'; label: string; sub: string; accent: string };

const REWARDS: Reward[] = [
  { kind: 'coffee', label: 'Flying Pumas', sub: 'Panama · washed', accent: '#9A5FC0' },
  { kind: 'perk', label: '10% off', sub: 'Any single origin', accent: '#00B18F' },
  { kind: 'coffee', label: 'Carnival', sub: 'Uganda · natural', accent: '#E23A2E' },
  { kind: 'tip', label: 'Brew tip', sub: 'Bloom 30s, then pour', accent: '#334FB4' },
  { kind: 'coffee', label: 'Solana', sub: 'Kenya · washed', accent: '#F6B50B' },
  { kind: 'perk', label: 'Free shipping', sub: 'No minimum today', accent: '#00B18F' },
  { kind: 'coffee', label: 'Eclipse', sub: 'Tanzania · natural', accent: '#9A5FC0' },
  { kind: 'coffee', label: 'Ruby', sub: 'Colombia · honey', accent: '#E23A2E' },
  { kind: 'tip', label: 'Grind tip', sub: 'Coarser = sweeter', accent: '#334FB4' },
  { kind: 'coffee', label: 'Magnolia', sub: 'Colombia · washed', accent: '#00B18F' },
  { kind: 'perk', label: 'Double points', sub: 'On every bag', accent: '#F6B50B' },
  { kind: 'coffee', label: 'Bongo', sub: 'Burundi · washed', accent: '#334FB4' },
  { kind: 'coffee', label: 'Geisha drop', sub: 'Nano-lot · limited', accent: '#9A5FC0' },
  { kind: 'perk', label: 'Early access', sub: 'January releases', accent: '#00B18F' },
  { kind: 'coffee', label: 'Slingshot', sub: 'Colombia · natural', accent: '#E23A2E' },
  { kind: 'tip', label: 'Water tip', sub: '94°C for filter', accent: '#334FB4' },
  { kind: 'coffee', label: 'Wired', sub: 'Costa Rica · honey', accent: '#F6B50B' },
  { kind: 'perk', label: 'Gift wrap', sub: 'On the house', accent: '#00B18F' },
  { kind: 'coffee', label: 'Kamunyaka', sub: 'Kenya · washed', accent: '#9A5FC0' },
  { kind: 'coffee', label: 'El Grande', sub: 'Colombia · washed', accent: '#E23A2E' },
  { kind: 'tip', label: 'Storage tip', sub: 'Seal, cool, dark', accent: '#334FB4' },
  { kind: 'coffee', label: 'Thageini', sub: 'Kenya · supernatural', accent: '#F6B50B' },
  { kind: 'perk', label: '15% off', sub: 'Your next subscription', accent: '#00B18F' },
  { kind: 'coffee', label: 'Advent finale', sub: 'A surprise cup', accent: '#9A5FC0' },
];

const STORAGE_KEY = 'cypher-advent-opened';

function todayDoor(): number {
  const now = new Date();
  // In December, unlock up to today; otherwise let the ritual be fully replayable.
  if (now.getMonth() === 11) return Math.min(24, Math.max(1, now.getDate()));
  return 24;
}

export default function AdventCalendar() {
  const current = todayDoor();
  const [opened, setOpened] = useState<Set<number>>(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOpened(new Set(JSON.parse(raw) as number[]));
    } catch { /* private mode / blocked storage — fine */ }
  }, []);

  const openDoor = (day: number) => {
    if (day > current) return;
    setOpened(prev => {
      if (prev.has(day)) return prev;
      const next = new Set(prev);
      next.add(day);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch { /* ignore */ }
      return next;
    });
  };

  const openedCount = [...opened].filter(d => d <= current).length;

  return (
    <section className="relative overflow-hidden bg-[#202223] py-20 md:py-24 text-[#F4EBDB]">
      {/* faint starfield */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{ backgroundImage: 'radial-gradient(#FBF5EA 1px, transparent 1px)', backgroundSize: '26px 26px' }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-12">
        <div data-reveal className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <ArabicKicker ar="رزنامة ديسمبر" en="The Cypher advent" dark />
            <h2 className="mt-1 font-display text-[36px] uppercase leading-[0.96] sm:text-[52px] md:text-[60px]">
              A new cup behind<br />every door.
            </h2>
          </div>
          <div className="max-w-[360px] md:text-right">
            <p className="text-[15px] leading-[1.7] text-white/75">
              Our December ritual — a coffee, a perk or a brew tip for each day to Christmas.
              Doors open one at a time.
            </p>
            <p className="mt-3 font-stamp text-[11px] uppercase tracking-[0.1em] text-[#F6B50B]">
              Day {current} of 24 · {openedCount} opened
            </p>
          </div>
        </div>

        <div data-reveal className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 md:gap-3">
          {REWARDS.map((r, i) => {
            const day = i + 1;
            const locked = day > current;
            const isOpen = opened.has(day) && !locked;
            const isToday = day === current;
            return (
              <button
                key={day}
                type="button"
                disabled={locked}
                onClick={() => openDoor(day)}
                aria-label={
                  locked ? `Door ${day}, opens December ${day}`
                    : isOpen ? `Door ${day}: ${r.label}, ${r.sub}`
                    : `Open door ${day}`
                }
                className={`group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-[4px] border-2 p-2 text-center transition-all ${
                  locked
                    ? 'cursor-not-allowed border-white/12 bg-white/[0.03] text-white/30'
                    : isOpen
                    ? 'border-black bg-[#FBF5EA] text-black shadow-[3px_3px_0_rgba(0,0,0,0.5)]'
                    : 'border-white/25 bg-white/[0.05] text-[#F4EBDB] hover:-translate-y-[2px] hover:border-[#F6B50B]'
                } ${isToday && !isOpen ? 'cy-advent-today border-[#F6B50B]' : ''}`}
              >
                {isOpen ? (
                  <>
                    <span
                      className="absolute inset-x-0 top-0 h-[5px]"
                      style={{ backgroundColor: r.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-stamp text-[8px] uppercase tracking-[0.1em]" style={{ color: r.accent === '#F6B50B' || r.accent === '#00B18F' ? '#6b6b2b' : r.accent }}>
                      {r.kind === 'coffee' ? 'Coffee' : r.kind === 'perk' ? 'Perk' : 'Tip'}
                    </span>
                    <span className="mt-0.5 font-display text-[13px] uppercase leading-[0.95] sm:text-[15px]">
                      {r.label}
                    </span>
                    <span className="mt-0.5 text-[9.5px] leading-tight text-black/55">{r.sub}</span>
                  </>
                ) : (
                  <>
                    <span className={`font-display text-[22px] leading-none sm:text-[26px] ${isToday ? 'text-[#F6B50B]' : ''}`}>
                      {day}
                    </span>
                    <span className="mt-1 font-stamp text-[7.5px] uppercase tracking-[0.12em] text-white/35">
                      {locked ? `Dec ${day}` : isToday ? 'Today' : 'Open'}
                    </span>
                    {isToday && (
                      <SparkleMark size={12} color="#F6B50B" className="absolute right-1.5 top-1.5 text-black/0" />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>

        <div data-reveal className="mt-10 flex flex-col items-start gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-stamp text-[11px] uppercase tracking-[0.08em] text-white/60">
            One door a day · all December · shipped from Dubai
          </p>
          <StampButton href="/#shop-coffee" tone="gold" size="md">
            Shop today&apos;s coffee
          </StampButton>
        </div>
      </div>
    </section>
  );
}
