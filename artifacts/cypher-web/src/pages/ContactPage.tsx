import { useEffect } from 'react';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker } from '@/components/RoasterStamp';

const CHANNELS: { ar: string; en: string; lines: string[]; href?: string; cta?: string }[] = [
  { ar: 'المتجر', en: 'Online store & orders', lines: ['eshop@bycypher.com', '+971 4 228 6493'], href: 'mailto:eshop@bycypher.com', cta: 'Email the shop' },
  { ar: 'الجملة', en: 'Wholesale & green coffee', lines: ['hello@bycypher.com', 'For cafés, roasters & HORECA'], href: '/wholesale', cta: 'Wholesale enquiries' },
  { ar: 'الأكاديمية', en: 'Academy & training', lines: ['Barista courses & cuppings', 'In Al Quoz or at your bar'], href: '/#academy', cta: 'See courses' },
];

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = 'Contact & Visit — Al Quoz Roastery, Dubai | Cypher Urban Roastery';
    return () => { document.title = prev; };
  }, []);
  return (
    <div className="cypher-print-home min-h-screen bg-white">
      <SiteHeader />

      <section className="bg-[#F4EBDB] py-16 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
          <ArabicKicker ar="تواصل معنا" en="Get in touch" />
          <h1 className="mt-3 font-display text-[40px] uppercase leading-[0.98] tracking-[-0.01em] text-black sm:text-[52px]">
            Come say hello
          </h1>
          <p className="mt-3 max-w-[560px] text-[15px] leading-[1.6] text-[#45494B]">
            Questions about an order, a wholesale account, or the Academy? Reach the right desk below — or visit
            the roastery and tasting room in Al Quoz.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {CHANNELS.map(c => (
              <div key={c.en} className="flex flex-col rounded-[4px] border-2 border-black bg-[#FBF5EA] p-5 shadow-[3px_3px_0_rgba(0,0,0,0.9)]">
                <div className="font-arabic text-[22px] text-[#00B18F]">{c.ar}</div>
                <h3 className="mt-1 font-display text-[16px] uppercase tracking-[0.01em] text-black">{c.en}</h3>
                <div className="mt-3 flex-1 space-y-1 text-[13px] text-[#45494B]">
                  {c.lines.map(l => <div key={l}>{l}</div>)}
                </div>
                {c.href && <StampButton href={c.href} tone="ink" size="sm" className="mt-4 self-start">{c.cta}</StampButton>}
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[4px] border border-black/15 bg-[#FBF5EA] p-6">
              <h3 className="font-display text-[15px] uppercase tracking-[0.01em] text-black">The roastery</h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#45494B]">
                Al Quoz Industrial Area 3<br />6B Street, Complex 76, Warehouse No. 2<br />
                P.O. Box 454877, Dubai, United Arab Emirates
              </p>
            </div>
            <div className="rounded-[4px] border border-black/15 bg-[#FBF5EA] p-6">
              <h3 className="font-display text-[15px] uppercase tracking-[0.01em] text-black">Reach us</h3>
              <p className="mt-3 text-[14px] leading-[1.9] text-[#45494B]">
                Phone · <a className="underline decoration-[#00B18F] underline-offset-2" href="tel:+97142286493">+971 4 228 6493</a><br />
                Shop · <a className="underline decoration-[#00B18F] underline-offset-2" href="mailto:eshop@bycypher.com">eshop@bycypher.com</a><br />
                General · <a className="underline decoration-[#00B18F] underline-offset-2" href="mailto:hello@bycypher.com">hello@bycypher.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
