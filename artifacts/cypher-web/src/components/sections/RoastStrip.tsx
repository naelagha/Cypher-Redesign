import { CyFlame, CyGlobe, CyTrophy, CySprout, CyMedal } from '@/components/icons/cypher';

const items = [
  { icon: CyFlame, title: 'Freshly roasted', sub: 'Never pre-packaged' },
  { icon: CyGlobe, title: 'Ships worldwide', sub: 'Free over Dhs. 150.00' },
  { icon: CyTrophy, title: "World's 100 Best", sub: 'Coffee Shops' },
  { icon: CySprout, title: 'Ethically sourced', sub: 'Direct trade lots' },
  { icon: CyMedal, title: 'Award-winning', sub: 'Gold · GCA MENA 2026' },
];

/**
 * Printed spec strip — the roastery's "stamped guarantees" row.
 * Inked icon stamps + mono labels + dashed ticket-perforation dividers,
 * framed by heavy rules. See DESIGN.md — not a SaaS trust bar.
 */
export default function RoastStrip() {
  return (
    <div className="bg-[#FBF5EA] border-y-2 border-black py-4 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-center gap-x-7 gap-y-5 lg:flex-nowrap lg:gap-0 lg:divide-x-2 lg:divide-dashed lg:divide-black/30">
        {items.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="flex items-center justify-center gap-3 text-black basis-[44%] sm:basis-[28%] lg:basis-0 lg:flex-1 lg:px-5">
            {/* inked stamp */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border-2 border-black bg-black shadow-[2px_2px_0_rgba(0,0,0,0.25)]">
              <Icon size={16} strokeWidth={2.25} className="text-[#F4EBDB]" />
            </div>
            <div className="min-w-0">
              <div className="font-stamp text-[11.5px] uppercase tracking-[0.04em] leading-tight truncate">
                {title}
              </div>
              <div className="text-[11.5px] text-[#45494B] leading-tight truncate">{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
