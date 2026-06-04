const tags = [
  "🫒 Premium Olive Oil",
  "🌿 Zaatar & Spices",
  "🎁 Gift Hampers",
  "🏺 Ceramics"
];

export default function NabtihSection() {
  return (
    <section className="bg-[#F7F4EF] py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="rounded-xl overflow-hidden">
          <img
            src="https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png"
            alt="Nabtih by Cypher"
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div>
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-[#C8A96E] mb-4">
            Nabtih by Cypher
          </p>
          <h2 className="font-serif text-[48px] font-semibold text-[#0D0D0D] leading-[1.1] mb-5">
            From Farm<br />to <em className="text-[#C8A96E] italic">Your Table</em>
          </h2>
          <p className="text-[15px] text-[#666] leading-[1.7] mb-8">
            Nabtih sources premium artisan food directly from Palestinian farms — olive oils, spices, ceramics and heritage goods that tell a story. Every purchase supports the farmers who grow it.
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map(tag => (
              <span
                key={tag}
                className="text-[12px] font-semibold bg-white border border-[#e8e4de] text-[#555] px-3.5 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            className="bg-[#0D0D0D] text-white font-space text-[13px] font-semibold tracking-[.06em] uppercase px-8 py-4 rounded-md transition-colors hover:bg-[#00B18F]"
            data-testid="button-explore-nabtih"
          >
            EXPLORE NABTIH
          </button>
        </div>
      </div>
    </section>
  );
}
