import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';

const courses = ['Brew & You at Home', 'Brew School Solo', 'Group In-House Training', 'Private Sessions'];

export default function AcademySection() {
  return (
    <section id="academy" className="relative overflow-hidden border-b border-white/10 bg-[#202223]">
      {/* Full-bleed real Cypher screen-print illustration */}
      <img
        src="https://www.bycypher.com/cdn/shop/files/BREWING_GADGETS_1.jpg?width=1280"
        srcSet="https://www.bycypher.com/cdn/shop/files/BREWING_GADGETS_1.jpg?width=900 900w, https://www.bycypher.com/cdn/shop/files/BREWING_GADGETS_1.jpg?width=1280 1280w, https://www.bycypher.com/cdn/shop/files/BREWING_GADGETS_1.jpg?width=1900 1900w"
        sizes="100vw"
        alt="Cypher Academy — hand-brew class, screen-print illustration"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="lazy"
      />
      {/* Ink scrim so the poster type stays legible over the art */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#202223] from-25% via-[#202223]/85 to-[#202223]/35 md:via-[#202223]/70 md:to-transparent" />
      {/* Halftone tooth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-screen"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1.4px)', backgroundSize: '7px 7px' }}
      />

      <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1400px] flex-col justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="max-w-[580px]">
          <ArabicKicker ar="أكاديمية سايفر" en="Cypher Academy" dark />
          <h2
            className="mb-5 font-display text-[46px] uppercase leading-[0.96] text-[#FBF5EA] md:text-[64px]"
            style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.55)' }}
          >
            Master<br className="hidden sm:block" /> the craft
          </h2>
          <p className="mb-7 max-w-[440px] text-[16px] leading-[1.6] text-[#FBF5EA]/85 md:text-[17px]">
            First pour-over to pro barista. Hands-on courses for every level — at home or in person.
          </p>

          {/* Course types as printed ticket stubs, not a feature grid */}
          <div className="mb-8 flex flex-wrap gap-2.5">
            {courses.map(label => (
              <span
                key={label}
                className="rounded-[3px] border-2 border-[#F4EBDB]/75 bg-black/35 px-3 py-2 font-stamp text-[11px] uppercase tracking-[0.04em] text-[#F4EBDB] shadow-[2px_2px_0_#00B18F]"
              >
                {label}
              </span>
            ))}
          </div>

          <StampButton
            href="https://www.bycypher.com/pages/classes-training"
            external
            tone="green"
            size="lg"
            data-testid="link-explore-courses"
          >
            Explore courses
          </StampButton>
        </div>
      </div>
    </section>
  );
}
