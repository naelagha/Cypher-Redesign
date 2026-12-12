const merchImages = [
  { img: "RESILIENCE-BACK.png", alt: "Resilience Tee" },
  { img: "THECYPHER-BACK.png", alt: "The Cypher Tee" },
  { img: "THECODE-BACK.png", alt: "The Code Tee" }
];

export default function MerchSection() {
  return (
    <section className="bg-[#0D0D0D] py-[72px] px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <p className="text-[12px] font-bold tracking-[.12em] uppercase text-[#C8A96E] mb-4">
            Cypher Merch
          </p>
          <h2 className="font-serif text-[44px] font-semibold text-white leading-[1.1] mb-5">
            Wear the<br /><em className="text-[#C8A96E] italic">Culture</em>
          </h2>
          <p className="text-[15px] text-[#B8B4AE] leading-[1.7] mb-8">
            Limited-run Cypher apparel for those who live the craft. T-shirts, totes, and accessories made for the specialty coffee community.
          </p>
          <button
            className="bg-white text-[#0D0D0D] font-space text-[13px] font-semibold tracking-[.06em] uppercase px-8 py-4 rounded-md transition-colors hover:bg-[#C8A96E]"
            data-testid="button-shop-merch"
          >
            SHOP MERCH
          </button>
        </div>

        <div className="flex gap-4 shrink-0">
          {merchImages.map(({ img, alt }) => (
            <div
              key={img}
              className="w-[180px] h-[220px] bg-[#1a1a1a] rounded-lg overflow-hidden"
              data-testid={`merch-img-${alt.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <img
                src={`https://www.bycypher.com/cdn/shop/files/${img}`}
                alt={alt}
                className="w-full h-full object-cover p-4"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
