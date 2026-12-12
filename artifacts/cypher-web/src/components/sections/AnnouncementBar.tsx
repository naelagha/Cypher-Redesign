import React from 'react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#0D0D0D] text-white py-2.5 overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-[marquee_30s_linear_infinite]">
        <span className="px-10 text-[12px] tracking-[.08em] opacity-90 font-sans uppercase">
          ☕ FRESHLY ROASTED WEEKLY · SPECIALTY GRADE ARABICA · SHIPS WORLDWIDE · FREE SHIPPING OVER Dhs. 150.00 · DIRECT TRADE · ETHICALLY SOURCED · ROASTING SINCE 2017 · UAE&apos;S #1 SPECIALTY ROASTERY
        </span>
        <span className="px-10 text-[12px] tracking-[.08em] opacity-90 font-sans uppercase">
          ☕ FRESHLY ROASTED WEEKLY · SPECIALTY GRADE ARABICA · SHIPS WORLDWIDE · FREE SHIPPING OVER Dhs. 150.00 · DIRECT TRADE · ETHICALLY SOURCED · ROASTING SINCE 2017 · UAE&apos;S #1 SPECIALTY ROASTERY
        </span>
      </div>
    </div>
  );
}
