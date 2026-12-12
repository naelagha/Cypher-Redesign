export default function AnnouncementBar() {
  const ticker =
    'Freshly roasted weekly in Dubai  /  Specialty grade Arabica  /  Free UAE shipping over Dhs. 150.00  /  Ships worldwide  /  Direct trade since 2017';

  return (
    <div className="bg-[#1C1511] text-[#EFE9DF] py-2 overflow-hidden whitespace-nowrap border-b border-white/10">
      <div className="inline-flex animate-[marquee_34s_linear_infinite]">
        <span className="px-10 font-stamp text-[11px] tracking-[.06em] uppercase opacity-90">
          {ticker}
        </span>
        <span className="px-10 font-stamp text-[11px] tracking-[.06em] uppercase opacity-90">
          {ticker}
        </span>
      </div>
    </div>
  );
}
