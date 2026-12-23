import { useEffect } from 'react';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker } from '@/components/RoasterStamp';
import { EngravedDivider } from '@/components/EngravedDivider';

const OFFERS: { ar: string; en: string; body: string }[] = [
  { ar: 'البن الأخضر', en: 'Green coffee trading', body: 'Sourced, graded and shipped specialty lots from 20+ origins. Direct relationships, full traceability, sampling on request.' },
  { ar: 'للمحامص', en: 'Roasted for cafés', body: 'Wholesale roasted coffee on standing orders — Headstart, Coffisticated and Nobility, roast-dated and delivered across the UAE.' },
  { ar: 'الآلات والتدريب', en: 'Equipment & training', body: 'Machines, grinders and the Cypher Academy — barista training and cuppings to equip your team and keep the bar sharp.' },
];

export default function WholesalePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = 'Wholesale & Cafés — Partner with Cypher | Cypher Urban Roastery';
    return () => { document.title = prev; };
  }, []);
  return (
    <div className="cypher-print-home min-h-screen bg-white">
      <SiteHeader />

      <section className="bg-[#3B2140] text-white">
        <div className="mx-auto max-w-[900px] px-6 py-18 sm:px-10 sm:py-24 text-center">
          <ArabicKicker ar="الجملة" en="Wholesale & Partners" dark onColorBlock align="center" />
          <h1 className="mt-5 font-display text-[40px] uppercase leading-[0.96] tracking-[-0.01em] sm:text-[58px]">
            We're a coffee company,<br />not roasters only
          </h1>
          <p className="mx-auto mt-6 max-w-[600px] text-[16px] leading-[1.6] text-[#D7ECF7]">
            Around half of what Cypher does is trade green coffee for partners across the Gulf, the Arab world,
            Central Asia and Europe. If you run a café, a roastery or a HORECA programme, let's talk.
          </p>
          <div className="mt-8">
            <StampButton href="mailto:hello@bycypher.com?subject=Wholesale%20enquiry" tone="gold" size="lg">Start a wholesale enquiry</StampButton>
          </div>
        </div>
      </section>

      <section className="bg-[#F4EBDB] py-16 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
          <div className="grid gap-4 md:grid-cols-3">
            {OFFERS.map(o => (
              <div key={o.en} className="rounded-[4px] border-2 border-black bg-[#FBF5EA] p-6 shadow-[3px_3px_0_rgba(0,0,0,0.9)]">
                <div className="font-arabic text-[22px] text-[#00B18F]">{o.ar}</div>
                <h3 className="mt-1 font-display text-[17px] uppercase tracking-[0.01em] text-black">{o.en}</h3>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#45494B]">{o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#F4EBDB]"><div className="mx-auto max-w-[1200px] px-6 sm:px-10"><EngravedDivider tone="cobalt" /></div></div>

      <section className="bg-[#F4EBDB] py-16 sm:py-20">
        <div className="mx-auto max-w-[680px] px-6 sm:px-10 text-center">
          <ArabicKicker ar="لنبدأ" en="How it works" align="center" />
          <h2 className="mb-4 mt-3 font-display text-[28px] uppercase leading-[1.02] text-black sm:text-[34px]">
            From sample to standing order
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#45494B]">
            Tell us what you need — origin, volume, roast profile and cadence. We send samples and scores,
            agree a profile, and set a roast-dated delivery schedule. Long-term relationships, transparent
            pricing, specialty-grade only.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <StampButton href="mailto:hello@bycypher.com?subject=Wholesale%20enquiry" tone="green" size="lg">Email hello@bycypher.com</StampButton>
            <StampButton href="/contact" tone="ink" size="lg">All contact details</StampButton>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
