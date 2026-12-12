import { Link } from 'wouter';
import { Sparkles, Coffee, Repeat, Settings2, ArrowUpRight, Leaf, Sprout, Shirt } from 'lucide-react';
import { ArabicKicker } from '@/components/RoasterStamp';

type Journey = {
  key: string;
  icon: typeof Coffee;
  title: string;
  sub: string;
  href: string;
  route?: boolean;
  color: string;
  textDark?: boolean;
};

const PRIMARY: Journey[] = [
  { key: 'quiz', icon: Sparkles, title: 'New to specialty?', sub: 'Take the 60-second coffee quiz', href: '/quiz', route: true, color: '#E23A2E' },
  { key: 'beans', icon: Coffee, title: 'Shop the beans', sub: 'Single origins, blends & roasts', href: '/#shop-coffee', color: '#00B18F' },
  { key: 'club', icon: Repeat, title: 'The Cypher Club', sub: 'A machine + fresh coffee, monthly', href: '/subscription', route: true, color: '#334FB4' },
  { key: 'gear', icon: Settings2, title: 'Brew at home', sub: 'Machines, capsules & gear', href: '/#capsules-machines', color: '#F6B50B', textDark: true },
];

const SECONDARY: Journey[] = [
  { key: 'tea', icon: Leaf, title: 'Tea & Matcha', sub: '', href: '/#tea-matcha', color: '#00B18F' },
  { key: 'nabtih', icon: Sprout, title: 'Nabtih pantry', sub: '', href: '/#nabtih-world', color: '#F6B50B' },
  { key: 'merch', icon: Shirt, title: 'Wear the culture', sub: '', href: '/#merch', color: '#9A5FC0' },
];

function Halftone({ light }: { light?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        opacity: 0.5,
        backgroundImage: `radial-gradient(${light ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.12)'} 1px, transparent 1.4px)`,
        backgroundSize: '7px 7px',
      }}
    />
  );
}

function PrimaryTile({ j }: { j: Journey }) {
  const Icon = j.icon;
  const dark = j.textDark;
  const body = (
    <div
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[4px] border-2 border-black p-6 transition-transform duration-200 hover:-translate-y-1"
      style={{ backgroundColor: j.color, minHeight: 190 }}
    >
      <Halftone light={!dark} />
      <div className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-[3px] border-2 border-black ${dark ? 'bg-black/10' : 'bg-white/15'}`}>
        <Icon size={22} strokeWidth={1.9} className={dark ? 'text-black' : 'text-[#F4EBDB]'} />
      </div>
      <div className="relative z-10 mt-5">
        <div className={`font-display text-[21px] uppercase leading-[1.05] ${dark ? 'text-black' : 'text-[#F4EBDB]'}`}>
          {j.title}
        </div>
        <div className={`mt-1.5 text-[13.5px] leading-snug ${dark ? 'text-black/75' : 'text-[#F4EBDB]/85'}`}>
          {j.sub}
        </div>
      </div>
      <span
        className={`absolute right-5 top-5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${dark ? 'bg-black text-[#F6B50B]' : 'bg-[#F4EBDB] text-black'}`}
      >
        <ArrowUpRight size={16} strokeWidth={2} />
      </span>
    </div>
  );
  return j.route ? (
    <Link href={j.href} data-testid={`journey-${j.key}`} className="block h-full">{body}</Link>
  ) : (
    <a href={j.href} data-testid={`journey-${j.key}`} className="block h-full">{body}</a>
  );
}

export default function JourneyRouter() {
  return (
    <section id="start-here" className="bg-[#F4EBDB] border-b border-black/12 py-16 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <ArabicKicker ar="من أين تبدأ" en="Where to start" />
            <h2 className="font-display text-[34px] md:text-[42px] text-black uppercase leading-[1.02]">
              Find your way in
            </h2>
          </div>
          <p className="text-[14px] text-[#45494B] max-w-[340px] sm:text-right">
            However you take your coffee — pick a lane and we&apos;ll get you there.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRIMARY.map(j => <PrimaryTile key={j.key} j={j} />)}
        </div>

        {/* Secondary quick links */}
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3">
          <span className="font-stamp text-[11px] uppercase tracking-[0.06em] text-[#45494B]">
            Also exploring
          </span>
          {SECONDARY.map(s => {
            const Icon = s.icon;
            return (
              <a
                key={s.key}
                href={s.href}
                data-testid={`journey-secondary-${s.key}`}
                className="group inline-flex items-center gap-2 rounded-[3px] border border-black/20 bg-[#FBF5EA] px-3.5 py-2 text-[13px] font-semibold text-black transition-colors hover:border-black"
              >
                <Icon size={14} strokeWidth={1.9} style={{ color: s.color }} />
                {s.title}
                <ArrowUpRight size={13} strokeWidth={1.9} className="text-[#45494B] group-hover:text-black" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
