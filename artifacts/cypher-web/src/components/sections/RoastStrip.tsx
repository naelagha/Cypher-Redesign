import { Flame, Globe, Star, Sprout, Award } from 'lucide-react';

const items = [
  { icon: Flame, title: 'Freshly roasted', sub: 'Never pre-packaged' },
  { icon: Globe, title: 'Ships worldwide', sub: 'Free over Dhs. 150.00' },
  { icon: Star, title: '4.8 / 5 stars', sub: '3,200+ reviews' },
  { icon: Sprout, title: 'Ethically sourced', sub: 'Direct trade lots' },
  { icon: Award, title: 'Specialty grade', sub: 'Roasting since 2017' },
];

export default function RoastStrip() {
  return (
    <div className="bg-[#EFE9DF] border-y border-[#231712]/12 py-4 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {items.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3 text-[#231712]">
            <div className="w-8 h-8 rounded-[6px] border border-[#231712]/15 bg-[#FAF8F4] flex items-center justify-center shrink-0">
              <Icon size={16} strokeWidth={1.75} className="text-[#231712]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold leading-tight truncate">{title}</div>
              <div className="text-[12px] text-[#574E45] leading-tight truncate">{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
