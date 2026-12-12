import { ArabicKicker } from '@/components/RoasterStamp';
import { BotanicalCoffeeBranch } from '@/components/PrintAccents';

const stats = [
  { num: '7+', label: 'Years of roasting' },
  { num: '3,200+', label: 'Happy customers' },
  { num: '20+', label: 'Origins sourced' },
  { num: '4.8 / 5', label: 'Average rating' },
];

export default function AboutSection() {
  return (
    <section className="bg-[#FBF5EA] py-20 px-6 md:px-12 border-t border-black/12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        <div className="rounded-[12px] overflow-hidden border border-black/12">
          <img
            src="https://www.bycypher.com/cdn/shop/files/Untitled-1-01_934fb07e-d20e-4f74-ae60-133d7410dc0d.png?v=1629291791"
            alt="Cypher Roastery"
            className="w-full h-[440px] object-cover"
          />
        </div>

        <div>
          <ArabicKicker ar="قصتنا" en="Our story" />
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-display text-[38px] md:text-[46px] text-black uppercase leading-[1.02]">
              Brewing culture since 2017
            </h2>
            <BotanicalCoffeeBranch variant="sprig" className="w-12 h-6 text-[#334FB4]/80 hidden sm:inline-block" />
          </div>
          <p className="text-[15px] text-[#45494B] leading-[1.7] mb-8">
            We started with one goal — to bring world-class specialty coffee to the UAE. Today, Cypher is more than a roastery. It&apos;s a community of coffee lovers, baristas, and explorers who believe every cup tells a story.
          </p>

          <div className="grid grid-cols-2 gap-6 mb-8 pt-6 border-t border-black/12">
            {stats.map(({ num, label }) => (
              <div key={label} data-testid={`stat-${label.replace(/\s+/g, '-').toLowerCase()}`}>
                <div className="font-display text-[36px] text-[#334FB4] mb-0.5 leading-none tabular-nums">
                  {num}
                </div>
                <div className="text-[13px] text-[#45494B]">{label}</div>
              </div>
            ))}
          </div>

          <button
            className="bg-black text-white text-[13px] font-semibold px-7 py-3.5 rounded-[8px] transition-colors hover:bg-[#202223]"
            data-testid="button-our-story"
          >
            Read our story
          </button>
        </div>
      </div>
    </section>
  );
}
