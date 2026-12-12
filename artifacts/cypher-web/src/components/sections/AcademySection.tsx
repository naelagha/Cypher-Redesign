import { Coffee, GraduationCap, Monitor, Award } from 'lucide-react';
import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';

const courses = [
  { icon: Coffee, label: 'Brew & You at Home' },
  { icon: GraduationCap, label: 'Brew School Solo' },
  { icon: Monitor, label: 'Group In-House Training' },
  { icon: Award, label: 'Private Sessions' },
];

export default function AcademySection() {
  return (
    <section id="academy" className="bg-[#202223] border-b border-white/10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2">
        <div className="relative overflow-hidden min-h-[480px] bg-[#E9C78B]">
          <img
            src="https://www.bycypher.com/cdn/shop/files/BREWING_GADGETS_1.jpg?width=1400"
            alt="Cypher Academy — hand-brew class, screen-print illustration"
            className="w-full h-full object-cover object-center absolute inset-0"
            style={{ minHeight: 480 }}
            loading="lazy"
          />
          <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-[0.12] bg-[radial-gradient(circle_at_center,transparent_55%,#000_100%)]" />
        </div>

        <div className="bg-[#202223] px-8 py-16 flex flex-col justify-center md:px-14">
          <ArabicKicker ar="أكاديمية سايفر" en="Cypher Academy" dark />
          <h2 className="font-display text-[42px] md:text-[50px] text-[#FBF5EA] uppercase leading-[1.02] mb-5">
            Master the craft
          </h2>
          <p className="text-[16px] text-[#FBF5EA]/80 leading-[1.6] mb-8 max-w-[460px]">
            First pour-over to pro barista. Hands-on courses for every level — at home or in person.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-9">
            {courses.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-black/25 border-2 border-[#F4EBDB]/80 rounded-[3px] p-4 flex items-center gap-3 shadow-[3px_3px_0_#00B18F] transition-transform duration-100 hover:-translate-y-[1px] cursor-pointer"
                data-testid={`course-card-${label.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <Icon size={18} strokeWidth={2} className="text-[#00B18F] shrink-0" />
                <span className="font-stamp text-[12px] uppercase tracking-[0.03em] text-[#F4EBDB]">
                  {label}
                </span>
              </div>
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
