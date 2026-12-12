import { Coffee, GraduationCap, Monitor, Award, ArrowUpRight } from 'lucide-react';
import { ArabicKicker } from '@/components/RoasterStamp';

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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {courses.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-black/20 border border-white/12 rounded-[3px] p-4 flex items-center gap-3 transition-colors hover:border-white/35 cursor-pointer"
                data-testid={`course-card-${label.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <Icon size={18} strokeWidth={1.75} className="text-[#00B18F] shrink-0" />
                <span className="text-[13px] font-semibold text-[#FBF5EA]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://www.bycypher.com/pages/classes-training"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#00B18F] text-black text-[13px] font-semibold py-3.5 px-7 rounded-[3px] hover:bg-[#00B18F]/90 transition-colors"
            data-testid="link-explore-courses"
          >
            <span>Explore courses</span>
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </section>
  );
}
