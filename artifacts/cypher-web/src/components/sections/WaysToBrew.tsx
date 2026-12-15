import { Link } from 'wouter';
import { ArabicKicker } from '@/components/RoasterStamp';
import {
  CyPourover,
  CyPortafilter,
  CyMoka,
  CyAeropress,
  CyFrenchPress,
  CyColdBrew,
} from '@/components/icons/cypher';

/**
 * Ways to brew — a slim engraved register of the six brew methods, each tied to
 * the grind it wants. Bridges straight into the product cards, where the same
 * grind options are chosen. Showcases the bespoke brew illustrations as one
 * printed row rather than stacked marketing blocks.
 */
const METHODS = [
  { key: 'pourover', name: 'Pour-over / V60', grind: 'Medium grind', Icon: CyPourover },
  { key: 'espresso', name: 'Espresso', grind: 'Fine grind', Icon: CyPortafilter },
  { key: 'moka', name: 'Moka Pot', grind: 'Fine–Medium', Icon: CyMoka },
  { key: 'aeropress', name: 'Aeropress', grind: 'Medium–Fine', Icon: CyAeropress },
  { key: 'french', name: 'French Press', grind: 'Coarse grind', Icon: CyFrenchPress },
  { key: 'cold', name: 'Cold Brew', grind: 'Extra coarse', Icon: CyColdBrew },
];

export default function WaysToBrew() {
  return (
    <section
      id="ways-to-brew"
      className="bg-[#F4EBDB] border-y-2 border-black py-12 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <ArabicKicker ar="بأي طريقة تحضّرها" en="However you brew" />
            <h2 className="font-display text-[30px] md:text-[38px] text-black uppercase leading-[1.02]">
              Ways to brew
            </h2>
          </div>
          <p className="text-[13.5px] text-[#45494B] max-w-[320px] sm:text-right leading-[1.55]">
            Every bag is ground to order for your method — or kept whole bean. Pick
            your grind on any coffee below.
          </p>
        </div>

        {/* gap-px over an ink backdrop = clean engraved hairlines at any column count */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-black/20 border-2 border-black rounded-[4px] overflow-hidden">
          {METHODS.map(m => (
            <div
              key={m.key}
              data-testid={`brew-method-${m.key}`}
              className="group flex flex-col items-center text-center gap-2.5 px-3 py-7 bg-white transition-colors hover:bg-[#F4EBDB]"
            >
              {/* struck Cypher stamp — cream coin, ink rule, dashed print ring */}
              <div className="relative h-[78px] w-[78px] shrink-0 rounded-full bg-[#FBF5EA] border-2 border-black flex items-center justify-center shadow-[2px_2px_0_rgba(0,0,0,0.18)] transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:shadow-[3px_3px_0_rgba(0,0,0,0.22)]">
                <span className="absolute inset-[5px] rounded-full border border-dashed border-black/30 pointer-events-none" />
                <m.Icon size={44} />
              </div>
              <div className="font-display text-[14px] md:text-[15px] text-black uppercase leading-[1.05] mt-1">
                {m.name}
              </div>
              <div className="font-stamp text-[10px] uppercase tracking-[0.06em] text-[#00765F] font-semibold">
                {m.grind}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
          <span className="font-stamp text-[11.5px] uppercase tracking-[0.05em] text-[#45494B]">
            Not sure which grind?
          </span>
          <Link
            href="/brew-gear"
            data-testid="link-brew-gear"
            className="font-stamp text-[11.5px] uppercase tracking-[0.05em] font-bold text-[#334FB4] underline underline-offset-4 decoration-2 hover:text-[#00B18F]"
          >
            See our brew gear &amp; guides →
          </Link>
        </div>
      </div>
    </section>
  );
}
