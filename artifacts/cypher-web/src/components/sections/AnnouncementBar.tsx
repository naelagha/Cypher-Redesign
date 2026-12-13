export default function AnnouncementBar() {
  const ticker =
    'NOT YOUR EVERYDAY COFFEE  /  FRESHLY ROASTED WEEKLY IN DUBAI  /  GOLD · GLOBAL COFFEE AWARDS MENA 2026  /  FREE UAE SHIPPING OVER DHS. 150.00  /  SHIPS WORLDWIDE  /  DIRECT TRADE SINCE 2017';

  return (
    <div className="bg-black text-[#FBF5EA] py-2 overflow-hidden whitespace-nowrap border-b border-black">
      <div className="inline-flex animate-[marquee_34s_linear_infinite]">
        <span className="px-10 font-stamp text-[11px] tracking-[.06em] uppercase">
          {ticker}
        </span>
        <span className="px-10 font-stamp text-[11px] tracking-[.06em] uppercase">
          {ticker}
        </span>
      </div>
    </div>
  );
}
