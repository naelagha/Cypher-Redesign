import { ArabicKicker } from '@/components/RoasterStamp';
import { CyPourover, CyAeropress, CyFrenchPress } from '@/components/icons/cypher';

const GUIDES = [
  {
    key: 'chemex',
    name: 'Chemex',
    note: 'Bright, clean, tea-like clarity',
    Icon: CyPourover,
    img: 'https://www.bycypher.com/cdn/shop/files/Artboard_11_copy_2_b54d7980-044a-466b-943a-563c5e3ab676.png',
  },
  {
    key: 'aeropress',
    name: 'Aeropress',
    note: 'Punchy, full-bodied, forgiving',
    Icon: CyAeropress,
    img: 'https://www.bycypher.com/cdn/shop/files/Artboard_11_copy_3_19a922a3-4c27-4858-a7e6-0f488e6681cd.png',
  },
  {
    key: 'french-press',
    name: 'French Press',
    note: 'Bold, heavy-bodied, no filter',
    Icon: CyFrenchPress,
    img: 'https://www.bycypher.com/cdn/shop/files/Artboard_11_copy_ae1e54b6-df2b-4457-abc9-b869e2ec8e7f.png',
  },
];

export default function BrewGuidesSection() {
  return (
    <section id="brew-guides" className="bg-[#F4EBDB] py-20 px-6 md:px-12 border-b-4 border-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <ArabicKicker ar="دليل التحضير" en="Decypher your brew" />
            <h2 className="font-display text-[36px] md:text-[44px] text-black uppercase leading-[1.02]">
              Free brew guides
            </h2>
          </div>
          <p className="text-[14px] text-[#45494B] max-w-[340px] sm:text-right">
            Our baristas&apos; exact recipes — dose, grind, water, time. Tap any card for the full card.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map(g => (
            <a
              key={g.key}
              href={`${g.img}?width=1200`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              data-testid={`brew-guide-${g.key}`}
            >
              <div className="bg-white border-2 border-black rounded-[4px] overflow-hidden transition-transform duration-200 group-hover:-translate-y-1">
                <img
                  src={`${g.img}?width=700`}
                  alt={`Cypher ${g.name} brew guide`}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2 mt-4">
                <div className="flex items-center gap-3">
                  <g.Icon size={40} className="shrink-0 self-center" />
                  <div>
                    <div className="font-display text-[20px] text-black uppercase leading-none">{g.name}</div>
                    <div className="text-[13px] text-[#45494B] mt-1.5">{g.note}</div>
                  </div>
                </div>
                <span className="inline-flex items-center font-stamp text-[12px] uppercase tracking-[0.04em] text-[#00B18F] shrink-0 underline underline-offset-4 decoration-2">
                  View
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
