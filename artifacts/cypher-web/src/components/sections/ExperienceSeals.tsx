import { ArrowUpRight } from 'lucide-react';
import { ArabicKicker } from '@/components/RoasterStamp';

const SEALS = [
  {
    key: 'headstart',
    name: 'Headstart',
    img: 'https://www.bycypher.com/cdn/shop/files/Headstart_c373e279-f965-4aba-93c5-096364f6adb7.png?width=600',
    blurb: 'New to specialty? Start here — approachable, easy-drinking roasts that ease you in.',
    accent: '#E23A2E',
  },
  {
    key: 'coffisticated',
    name: 'Coffisticated',
    img: 'https://www.bycypher.com/cdn/shop/files/Coffisticated_2f17f889-29e6-4c81-9310-f273b5888123.png?width=600',
    blurb: 'You taste the difference. Step into more complex, characterful single origins.',
    accent: '#F6B50B',
  },
  {
    key: 'nobility',
    name: 'Nobility',
    img: 'https://www.bycypher.com/cdn/shop/files/Nobility_871dba5a-aabc-4de7-a14f-cd23219a5636.png?width=600',
    blurb: 'A seasoned palate. Rare micro-lots and limited-edition beans for the devoted.',
    accent: '#00B18F',
  },
];

export default function ExperienceSeals() {
  return (
    <section id="shop-by-experience" className="bg-[#202223] py-20 px-6 md:px-12 border-b border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <ArabicKicker ar="اختر تجربتك" en="Shop by experience" dark />
            <h2 className="font-display text-[36px] md:text-[44px] text-[#FBF5EA] uppercase leading-[1.02]">
              Find your level
            </h2>
          </div>
          <p className="text-[14px] text-[#FBF5EA]/70 max-w-[320px] sm:text-right">
            Three ways in — pick the seal that sounds like you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEALS.map(seal => (
            <a
              key={seal.key}
              href="#shop-coffee"
              className="group flex flex-col items-center text-center"
              data-testid={`seal-${seal.key}`}
            >
              <div className="w-full bg-[#F4EBDB] border-2 border-black rounded-[4px] p-6 sm:p-8 transition-transform duration-200 group-hover:-translate-y-1">
                <img
                  src={seal.img}
                  alt={`${seal.name} — Cypher coffee experience seal`}
                  className="w-full max-w-[240px] mx-auto h-auto"
                  loading="lazy"
                />
              </div>
              <p className="text-[14px] text-[#FBF5EA]/80 leading-[1.6] mt-6 mb-3 max-w-[300px]">
                {seal.blurb}
              </p>
              <span
                className="inline-flex items-center gap-1 text-[13px] font-semibold transition-colors"
                style={{ color: seal.accent }}
              >
                Shop {seal.name}
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
