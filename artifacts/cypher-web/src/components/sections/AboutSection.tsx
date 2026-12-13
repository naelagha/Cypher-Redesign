import { ArabicKicker, StampTag } from '@/components/RoasterStamp';
import { BotanicalCoffeeBranch } from '@/components/PrintAccents';

const stats = [
  { num: '9+', label: 'Years of roasting' },
  { num: '24.7K', label: 'Community on @by_cypher' },
  { num: '20+', label: 'Origins sourced' },
  { num: 'Gold', label: 'Global Coffee Awards MENA 2026' },
];

const MARKS = ['Direct trade', 'Roasted fresh weekly', 'Specialty grade', 'Shipped worldwide'];

export default function AboutSection() {
  return (
    <section id="our-story" className="bg-[#FBF5EA] border-t border-black/12 scroll-mt-20">
      {/* Full-bleed roastery mural — real Cypher screen-print artwork */}
      <div className="relative w-full border-b-4 border-black bg-[#EFE4CF] overflow-hidden">
        <img
          src="https://www.bycypher.com/cdn/shop/files/ABOUT_US.jpg?width=1280"
          srcSet="https://www.bycypher.com/cdn/shop/files/ABOUT_US.jpg?width=600 600w, https://www.bycypher.com/cdn/shop/files/ABOUT_US.jpg?width=900 900w, https://www.bycypher.com/cdn/shop/files/ABOUT_US.jpg?width=1280 1280w, https://www.bycypher.com/cdn/shop/files/ABOUT_US.jpg?width=1900 1900w"
          sizes="100vw"
          alt="Cypher Urban Roastery since 2017 — roastery mural"
          loading="lazy"
          className="w-full h-[220px] sm:h-[300px] md:h-[380px] object-cover object-center"
        />
      </div>

      <div className="py-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div data-reveal>
            <ArabicKicker ar="قصتنا" en="Our story" />
            <div className="flex items-center gap-3 mb-5">
              <h2 className="font-display text-[38px] md:text-[46px] text-black uppercase leading-[1.02]">
                Brewing culture since 2017
              </h2>
              <BotanicalCoffeeBranch variant="sprig" className="w-12 h-6 text-[#334FB4]/80 hidden sm:inline-block" />
            </div>
            <p className="text-[16px] text-[#45494B] leading-[1.6] mb-6 max-w-[460px]">
              Where craft meets culture — specialty coffee sourced, graded and roasted in Dubai
              since 2017. A coffee company first: half of what we do is trading green coffee direct
              from producers who come back year after year. Precision, passion and personality — in
              every cup.
            </p>

            <div className="mb-8 flex flex-wrap gap-2">
              {MARKS.map(m => (
                <StampTag key={m} tone="ink">{m}</StampTag>
              ))}
            </div>

            <a
              href="/#the-code"
              className="inline-block bg-black text-white text-[13px] font-semibold px-7 py-3.5 rounded-[3px] transition-colors hover:bg-[#202223]"
              data-testid="button-our-story"
            >
              Read our story
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:pl-10 md:border-l border-black/12">
            {stats.map(({ num, label }) => (
              <div key={label} data-testid={`stat-${label.replace(/\s+/g, '-').toLowerCase()}`}>
                <div className="font-display text-[40px] md:text-[48px] text-[#334FB4] mb-1 leading-none tabular-nums">
                  {num}
                </div>
                <div className="text-[13px] text-[#45494B]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
