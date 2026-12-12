import React from 'react';

const items = [
  { icon: '☕', title: 'Freshly Roasted', sub: 'Never Pre-Packaged' },
  { icon: '🌍', title: 'Ships Worldwide', sub: 'Free over Dhs. 150.00' },
  { icon: '⭐', title: '4.8/5 Stars', sub: '3,200+ Reviews' },
  { icon: '🌱', title: 'Ethically Sourced', sub: 'Direct Trade' },
  { icon: '🏆', title: 'Specialty Grade', sub: 'Roasting Since 2017' }
];

export default function RoastStrip() {
  return (
    <div className="bg-[#00B18F] py-4 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-wrap justify-center md:justify-between items-center gap-6">
        {items.map((item, idx) => (
          <div key={idx} className="text-center text-[#0D0D0D] flex flex-col items-center">
            <div className="text-[20px] mb-1">{item.icon}</div>
            <div className="font-sans text-[13px] font-bold tracking-[.06em] uppercase whitespace-nowrap">{item.title}</div>
            <div className="font-sans text-[12px] font-medium text-[#0D0D0D]/85 whitespace-nowrap">{item.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
