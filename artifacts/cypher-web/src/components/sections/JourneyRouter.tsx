import { Link } from 'wouter';
import { Sparkles, Coffee, Repeat, Settings2, ArrowUpRight } from 'lucide-react';
import { ArabicKicker } from '@/components/RoasterStamp';
import { cdnImg, cdnSrcSet } from '@/lib/img';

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

// Row 1 — by intent (what do you want to do)
const PRIMARY: Journey[] = [
  { key: 'quiz', icon: Sparkles, title: 'New to specialty?', sub: 'Take the 60-second coffee quiz', href: '/quiz', route: true, color: '#E23A2E' },
  { key: 'beans', icon: Coffee, title: 'Shop the beans', sub: 'Single origins, blends & roasts', href: '/#shop-coffee', color: '#00B18F' },
  { key: 'club', icon: Repeat, title: 'The Cypher Club', sub: 'A machine + fresh coffee, monthly', href: '/subscription', route: true, color: '#334FB4' },
  { key: 'gear', icon: Settings2, title: 'Brew at home', sub: 'Capsules, drip & machines', href: '/#capsules-drip', color: '#F6B50B', textDark: true },
];

// Row 2 — by palate (how experienced are you); each seal preselects a roast filter
const SEALS = [
  {
    key: 'headstart',
    name: 'Headstart',
    img: 'https://www.bycypher.com/cdn/shop/files/Headstart_c373e279-f965-4aba-93c5-096364f6adb7.png?width=600',
    blurb: 'New to specialty — approachable, easy-drinking roasts that ease you in.',
    href: '/#coffee-light',
    accent: '#E23A2E',
  },
  {
    key: 'coffisticated',
    name: 'Coffisticated',
    img: 'https://www.bycypher.com/cdn/shop/files/Coffisticated_2f17f889-29e6-4c81-9310-f273b5888123.png?width=600',
    blurb: 'You taste the difference — complex, characterful single origins.',
    href: '/#coffee-single',
    accent: '#F6B50B',
  },
  {
    key: 'nobility',
    name: 'Nobility',
    img: 'https://www.bycypher.com/cdn/shop/files/Nobility_871dba5a-aabc-4de7-a14f-cd23219a5636.png?width=600',
    blurb: 'A seasoned palate — rare micro-lots and limited-edition beans.',
    href: '/#coffee-specialty',
    accent: '#00B18F',
  },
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
            However you take your coffee — pick a lane, or choose the palate that sounds like you.
          </p>
        </div>

        {/* Row 1 — by intent */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRIMARY.map(j => <PrimaryTile key={j.key} j={j} />)}
        </div>

        {/* Row 2 — by palate (the experience seals, wired to roast filters) */}
        <div className="mt-12 pt-10 border-t border-black/15">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-stamp text-[11px] uppercase tracking-[0.07em] text-[#45494B]">
              Or shop by palate
            </span>
            <span className="h-px flex-1 bg-black/12" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEALS.map(seal => (
              <a
                key={seal.key}
                href={seal.href}
                className="group flex flex-col items-center text-center"
                data-testid={`seal-${seal.key}`}
              >
                <div className="w-full bg-[#FBF5EA] border-2 border-black rounded-[4px] p-6 sm:p-7 shadow-[3px_3px_0_rgba(0,0,0,0.9)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-[5px_5px_0_rgba(0,0,0,0.9)]">
                  <img
                    src={cdnImg(seal.img, 400)}
                    srcSet={cdnSrcSet(seal.img, [200, 300, 400])}
                    sizes="200px"
                    alt={`${seal.name} — Cypher coffee experience seal`}
                    className="w-full max-w-[200px] mx-auto h-auto"
                    loading="lazy"
                  />
                </div>
                <p className="text-[13.5px] text-[#45494B] leading-[1.6] mt-5 mb-2.5 max-w-[300px]">
                  {seal.blurb}
                </p>
                <span
                  className="inline-flex items-center gap-1.5 font-stamp text-[12px] uppercase tracking-[0.04em] underline underline-offset-4 decoration-2"
                  style={{ color: seal.accent }}
                >
                  Shop {seal.name}
                  <ArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
