import { Fragment } from 'react';
import { SparkleMark } from '@/components/PrintAccents';

/**
 * Cypher's signature repeated-type beat — echoing the roastery's Instagram posts
 * that chant a single line across the whole frame ("NOMINATED NOMINATED…").
 * Here the brand promise "DECODE YOUR CUP" is repeated bilingually with the
 * شيفرة logo word, struck in bold display caps on an ink band, drifting slowly.
 * Decorative transition into the brand-soul movement; paused on hover and for
 * reduced-motion users.
 */
function Unit() {
  return (
    <span className="flex items-center gap-x-7 pr-7 sm:gap-x-9 sm:pr-9">
      <span className="font-display text-[clamp(26px,3.6vw,44px)] uppercase leading-none tracking-[0.005em] text-[#F4EBDB]">
        Decode your cup
      </span>
      <SparkleMark size={18} className="shrink-0 text-[#F3C13C]" />
      <span className="font-display text-[clamp(26px,3.6vw,44px)] leading-none text-[#F3C13C]" dir="rtl">
        شيفرة
      </span>
      <SparkleMark size={18} className="shrink-0 text-[#D83A2C]" />
    </span>
  );
}

export function CipherMarquee() {
  // Two identical tracks so the -50% translation loops seamlessly.
  const track = (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <Fragment key={i}>
          <Unit />
        </Fragment>
      ))}
    </div>
  );

  return (
    <section
      aria-hidden="true"
      className="relative overflow-hidden border-y-2 border-black bg-[#15120E] py-3.5 sm:py-4"
    >
      {/* faint halftone so the ink band matches the engraved print register */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(rgba(244,235,219,0.5) 1px, transparent 1.4px)',
          backgroundSize: '7px 7px',
        }}
      />
      <div className="group relative flex w-max animate-[cipher-marquee_34s_linear_infinite] motion-reduce:animate-none hover:[animation-play-state:paused]">
        {track}
        {track}
      </div>
    </section>
  );
}
