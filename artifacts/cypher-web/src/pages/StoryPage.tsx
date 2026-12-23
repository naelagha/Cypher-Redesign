import { useEffect } from 'react';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker } from '@/components/RoasterStamp';
import { EngravedDivider } from '@/components/EngravedDivider';
import DecodeText from '@/components/DecodeText';

const STATS: [string, string][] = [
  ['2017', 'Roasting in Dubai since'],
  ['20+', 'Origins, direct-traded'],
  ['3', 'Lines — Headstart · Coffisticated · Nobility'],
  ['Gold', 'GCA MENA 2026'],
];

const CODES: { ar: string; en: string; body: string }[] = [
  { ar: 'شيفرة', en: 'The cipher', body: 'Coffee is something to decode — terroir, fermentation, roast. Every cup is a code worth cracking.' },
  { ar: 'صِفر', en: 'The zero', body: 'Ṣifr — the Arabic word for zero, the number the region gave the world. A nod to where we roast and who we are.' },
  { ar: 'سايفر', en: 'The circle', body: 'A hip-hop cypher: a freestyle circle where ideas flow unprepared. This is an URBAN roastery.' },
];

export default function StoryPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = 'Our Story — The Name Is a Code | Cypher Urban Roastery';
    return () => { document.title = prev; };
  }, []);
  return (
    <div className="cypher-print-home min-h-screen bg-white">
      <SiteHeader />

      <section className="bg-[#0E4D3C] text-[#F4EBDB]">
        <div className="mx-auto max-w-[900px] px-6 py-20 sm:px-10 sm:py-28 text-center">
          <ArabicKicker ar="قصتنا" en="Our Story" dark onColorBlock align="center" />
          <h1 className="mt-5 font-display text-[44px] uppercase leading-[0.95] tracking-[-0.01em] sm:text-[66px]">
            The name is a <DecodeText text="code" className="text-[#F3C13C]" />
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-[16px] leading-[1.6] text-[#CBBE9F]">
            Cypher Urban Roastery sources, grades and roasts specialty coffee in Dubai — and trades green
            coffee to roasters across the Gulf, the Arab world, Central Asia and Europe. Not your everyday coffee.
          </p>
        </div>
      </section>

      <section className="bg-[#F4EBDB]">
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-px bg-black/10 sm:grid-cols-4">
          {STATS.map(([n, l]) => (
            <div key={l} className="bg-[#F4EBDB] p-6 text-center">
              <div className="font-display text-[30px] text-black sm:text-[36px]">{n}</div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.1em] text-[#45494B]">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F4EBDB] py-16 sm:py-20">
        <div className="mx-auto max-w-[760px] px-6 sm:px-10">
          <ArabicKicker ar="اسم من ثلاث طبقات" en="One name, three codes" />
          <div className="mt-8 space-y-7">
            {CODES.map(c => (
              <div key={c.en} className="flex gap-5 border-b border-black/10 pb-7">
                <div className="shrink-0 font-arabic text-[34px] leading-none text-[#00B18F]">{c.ar}</div>
                <div>
                  <h3 className="font-display text-[18px] uppercase tracking-[0.01em] text-black">{c.en}</h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#45494B]">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#F4EBDB]"><div className="mx-auto max-w-[1200px] px-6 sm:px-10"><EngravedDivider tone="green" /></div></div>

      <section className="bg-[#F4EBDB] py-16 sm:py-20">
        <div className="mx-auto max-w-[760px] px-6 sm:px-10 text-[15px] leading-[1.75] text-[#45494B]">
          <ArabicKicker ar="الحرفة والثقافة" en="Craft meets culture" />
          <h2 className="mb-5 mt-3 font-display text-[28px] uppercase leading-[1.02] text-black sm:text-[34px]">
            A coffee company, not roasters only
          </h2>
          <p className="mb-5">
            About half of what we do is trading green coffee — sourcing, grading and moving specialty lots for
            partners across the region. The other half is roasting the best of it under our own three lines:
            <strong className="text-black"> Headstart</strong> for everyday espresso and volume,
            <strong className="text-black"> Coffisticated</strong> for the fruit-forward African territory, and
            <strong className="text-black"> Nobility</strong> for nano-lots, auction coffees and experimental ferments.
          </p>
          <p className="mb-5">
            We build long relationships with producers rather than chasing the lowest price. “A lot of producers,
            when they hear Dubai, they see the dollar sign. That’s not the right approach with us.” Patience,
            transparency and craft — from the farm to the roastery to your cup.
          </p>
          <p>
            There’s no café. There’s a roasting facility and a tasting room in Al Quoz, where the beans are
            cupped, scored and released. If you believe you know everything, that’s the minute you stop growing —
            so we keep decoding. <strong className="text-black">Sip · Reflect · Connect.</strong>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <StampButton href="/subscription" tone="green" size="lg">Join The Cypher Club</StampButton>
            <StampButton href="/#shop-coffee" tone="ink" size="lg">Shop the coffee</StampButton>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
