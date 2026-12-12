const stats = [
  { num: '7+', label: 'Years of roasting' },
  { num: '3,200+', label: 'Happy customers' },
  { num: '20+', label: 'Origins sourced' },
  { num: '4.8 / 5', label: 'Average rating' },
];

export default function AboutSection() {
  return (
    <section className="bg-[#FAF8F4] py-20 px-6 md:px-12 border-t border-[#231712]/10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <div className="rounded-[12px] overflow-hidden border border-[#231712]/12">
          <img
            src="https://www.bycypher.com/cdn/shop/files/Untitled-1-01_934fb07e-d20e-4f74-ae60-133d7410dc0d.png?v=1629291791"
            alt="Cypher Roastery"
            className="w-full h-[440px] object-cover"
          />
        </div>

        <div>
          <p className="text-[14px] font-medium text-[#574E45] mb-2">
            Our story
          </p>
          <h2 className="font-display text-[38px] md:text-[46px] font-extrabold text-[#231712] leading-[1.06] mb-5">
            Brewing culture since 2017
          </h2>
          <p className="text-[15px] text-[#574E45] leading-[1.7] mb-8">
            We started with one goal — to bring world-class specialty coffee to the UAE. Today, Cypher is more than a roastery. It&apos;s a community of coffee lovers, baristas, and explorers who believe every cup tells a story.
          </p>

          <div className="grid grid-cols-2 gap-6 mb-8 pt-6 border-t border-[#231712]/10">
            {stats.map(({ num, label }) => (
              <div key={label} data-testid={`stat-${label.replace(/\s+/g, '-').toLowerCase()}`}>
                <div className="font-display text-[36px] font-extrabold text-[#231712] mb-0.5 leading-none tabular-nums">
                  {num}
                </div>
                <div className="text-[13px] text-[#574E45]">{label}</div>
              </div>
            ))}
          </div>

          <button
            className="bg-[#231712] text-[#FAF8F4] text-[13px] font-semibold px-7 py-3.5 rounded-[8px] transition-colors hover:bg-[#3A271F]"
            data-testid="button-our-story"
          >
            Read our story
          </button>
        </div>
      </div>
    </section>
  );
}
