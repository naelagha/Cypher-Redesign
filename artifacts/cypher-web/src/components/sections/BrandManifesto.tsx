import { ArabicKicker, StampTag } from '@/components/RoasterStamp';
import { BotanicalCoffeeBranch, PrintRosetteSeal } from '@/components/PrintAccents';

const MARKS = ['Direct trade', 'Roasted fresh weekly', 'Specialty grade', 'Shipped worldwide'];

export default function BrandManifesto() {
  return (
    <section className="relative overflow-hidden border-b border-black/15 bg-[#3B2140] text-[#F4EBDB]">
      {/* Faint halftone print texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1.4px)',
          backgroundSize: '7px 7px',
        }}
      />

      {/* Large engraved coffee-branch watermarks, like an inked bag-label corner */}
      <BotanicalCoffeeBranch variant="branch" className="pointer-events-none absolute -bottom-8 -left-6 h-44 w-44 -rotate-[18deg] text-black/[0.09] sm:h-56 sm:w-56" />
      <BotanicalCoffeeBranch variant="branch" className="pointer-events-none absolute -top-10 right-24 hidden h-40 w-40 rotate-[150deg] text-black/[0.07] lg:block" />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 py-16 md:px-12 md:py-20 text-center">
        <ArabicKicker ar="محمصة سايفر الحضرية" en="Est. 2017 · Dubai, UAE" onColorBlock align="center" />

        <div className="mt-4 flex items-center justify-center gap-4">
          <BotanicalCoffeeBranch variant="branch" className="hidden h-10 w-10 text-[#F3C13C] sm:inline-block" />
          <h2
            className="font-display text-[38px] uppercase leading-[0.98] text-[#F4EBDB] sm:text-[52px] md:text-[62px]"
            style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.28)' }}
          >
            Where craft<br className="hidden sm:block" /> meets culture.
          </h2>
          <BotanicalCoffeeBranch variant="branch" className="hidden h-10 w-10 -scale-x-100 text-[#F3C13C] sm:inline-block" />
        </div>

        <p className="mx-auto mt-6 max-w-[620px] text-[16px] leading-[1.65] text-white/90 sm:text-[17px]">
          Specialty coffee roasted in the heart of the UAE — single-origin Arabica, sourced direct,
          roasted fresh every week, and sent to cups around the world.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {MARKS.map(m => (
            <StampTag key={m} tone="gold">{m}</StampTag>
          ))}
        </div>
      </div>

      <div className="absolute right-5 top-5 z-10 hidden sm:block md:right-10">
        <PrintRosetteSeal
          idSuffix="manifesto"
          text="SPECIALTY GRADE · DIRECT TRADE · SINCE 2017 · "
          centerLabel="CYP"
        />
      </div>
    </section>
  );
}
