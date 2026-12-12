import { Coffee, GraduationCap, Monitor, Award } from 'lucide-react';

const courses = [
  { icon: Coffee, label: "Brew & You at Home" },
  { icon: GraduationCap, label: "Brew School Solo" },
  { icon: Monitor, label: "Group In-House Training" },
  { icon: Award, label: "Private Sessions" }
];

export default function AcademySection() {
  return (
    <section id="academy" className="bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2">
        <div className="relative overflow-hidden min-h-[520px]">
          <img
            src="https://www.bycypher.com/cdn/shop/files/Untitled-1-01_934fb07e-d20e-4f74-ae60-133d7410dc0d.png?v=1629291791"
            alt="Cypher Academy"
            className="w-full h-full object-cover object-center absolute inset-0"
            style={{ minHeight: 520 }}
          />
        </div>

        <div className="bg-[#0a0a0a] px-10 py-[72px] flex flex-col justify-center md:px-16">
          <p className="text-[12px] font-bold tracking-[.12em] uppercase text-[#00B18F] mb-4">
            Cypher Academy
          </p>
          <h2 className="font-serif text-[52px] font-bold text-white leading-[1.1] mb-5">
            Master<br />the <em className="text-[#C8A96E] italic">Craft</em>
          </h2>
          <p className="text-[15px] text-[#C4C0BA] leading-[1.7] mb-8">
            From your first pour-over to advanced barista techniques — hands-on workshops and courses designed for every level of coffee lover, at home or in person.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {courses.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-[#111] border border-[#222] rounded-lg p-4 flex items-center gap-2.5 transition-colors hover:border-[#00B18F] cursor-pointer"
                data-testid={`course-card-${label.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <Icon size={28} className="text-[#00B18F] shrink-0" />
                <span className="font-space text-[12px] font-semibold tracking-[.05em] uppercase text-[#E0DDD8]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://www.bycypher.com/pages/classes-training"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#00B18F] text-[#0D0D0D] text-center font-space text-[13px] font-bold tracking-[.06em] uppercase py-4 px-8 rounded-md hover:bg-[#00C9A2] transition-colors block"
            data-testid="link-explore-courses"
          >
            EXPLORE COURSES ↗
          </a>
        </div>
      </div>
    </section>
  );
}
