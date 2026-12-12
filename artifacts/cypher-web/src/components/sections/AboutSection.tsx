const stats = [
  { num: "7+", label: "Years of Roasting" },
  { num: "3,200+", label: "Happy Customers" },
  { num: "20+", label: "Origins Sourced" },
  { num: "4.8/5", label: "Average Rating" }
];

export default function AboutSection() {
  return (
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="rounded-xl overflow-hidden">
          <img
            src="https://www.bycypher.com/cdn/shop/files/Untitled-1-01_934fb07e-d20e-4f74-ae60-133d7410dc0d.png?v=1629291791"
            alt="Cypher Roastery"
            className="w-full h-[460px] object-cover"
          />
        </div>

        <div>
          <p className="text-[12px] font-bold tracking-[.12em] uppercase text-[#007A62] mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-[44px] font-semibold text-[#0D0D0D] leading-[1.1] mb-5">
            Brewing <em className="text-[#8A6828] italic">Culture</em><br />Since 2017
          </h2>
          <p className="text-[15px] text-[#555] leading-[1.7] mb-8">
            We started with one goal — to bring world-class specialty coffee to the UAE. Today, Cypher is more than a roastery. It's a community of coffee lovers, baristas, and explorers who believe every cup tells a story.
          </p>

          <div className="grid grid-cols-2 gap-6 mb-8">
            {stats.map(({ num, label }) => (
              <div key={label} data-testid={`stat-${label.replace(/\s+/g, '-').toLowerCase()}`}>
                <div className="font-serif text-[40px] font-semibold text-[#007A62] mb-1">{num}</div>
                <div className="text-[13px] text-[#6B6B6B]">{label}</div>
              </div>
            ))}
          </div>

          <button
            className="bg-[#231712] text-white font-space text-[13px] font-semibold tracking-[.06em] uppercase px-8 py-4 rounded-md transition-colors hover:bg-[#3A271F]"
            data-testid="button-our-story"
          >
            OUR STORY
          </button>
        </div>
      </div>
    </section>
  );
}
