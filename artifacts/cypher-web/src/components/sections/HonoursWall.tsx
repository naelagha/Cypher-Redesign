import { ArabicKicker, StampTag, CountryFlag } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { SparkleMark } from '@/components/PrintAccents';
import { flagFor, flavourColor } from '@/lib/originFlavour';

/**
 * "The Nobility Collection — Award-Winning Coffees" — the honours wall.
 *
 * Every lot, rank, origin, varietal and price here is real, straight from Cypher's
 * own Award-Winning Coffees collection: eight competition lots from six origins —
 * Cup of Excellence rankings, Global Coffee Awards MENA golds, ACT auction winners
 * and a Private Coffee Auction placing. This is the recognition lane (what we've won
 * and what you can buy), distinct from WorldDispatch (where we travel). Letterpress
 * "trophy case" on ink, with competition ribbons colour-coded per award body.
 */

type Award = 'COE' | 'GCA' | 'ACT' | 'PCA';

type Lot = {
  name: string;
  origin: string; // Country · Region
  award: Award;
  credential: string;
  notes: string[];
  spec: string;
  price: string;
};

/** Competition → ribbon label + brand colour. */
const AWARDS: Record<Award, { label: string; bg: string; text: string }> = {
  COE: { label: 'Cup of Excellence', bg: '#334FB4', text: '#FBF5EA' },
  GCA: { label: 'GCA MENA · Gold', bg: '#F6B50B', text: '#202223' },
  ACT: { label: 'ACT Auction Winner', bg: '#00B18F', text: '#202223' },
  PCA: { label: 'Private Auction', bg: '#9A5FC0', text: '#FBF5EA' },
};

const LOTS: Lot[] = [
  {
    name: 'Cerro Azul Geisha',
    origin: 'Colombia · Valle del Cauca',
    award: 'GCA',
    credential: 'Gold · Filter Geisha · GCA MENA 2026',
    notes: ['Lavender', 'Strawberry', 'Hibiscus'],
    spec: 'Geisha · Natural · 1,700–2,000 m',
    price: 'AED 270',
  },
  {
    name: 'Geisha Suprema',
    origin: 'Bolivia · Caranavi',
    award: 'GCA',
    credential: 'Gold · Filter Geisha · GCA MENA 2026',
    notes: ['Jasmine', 'Lemon curd', 'Toffee'],
    spec: 'Geisha · Coco natural · 1,642 m',
    price: 'AED 200',
  },
  {
    name: 'Finca Los Santos',
    origin: 'Peru · Amazonas',
    award: 'COE',
    credential: 'Cup of Excellence · National Winner',
    notes: ['Bergamot', 'White flowers', 'Caramel'],
    spec: 'Geisha · Washed · 1,700 m',
    price: 'AED 120',
  },
  {
    name: 'Finca Huehuetepan',
    origin: 'Mexico · Veracruz',
    award: 'COE',
    credential: 'Cup of Excellence Mexico 2024 · Rank 10',
    notes: ['Marmalade', 'Grapes', 'Vanilla', 'Dark cherry'],
    spec: 'Typica · Experimental natural · 1,300 m',
    price: 'AED 160',
  },
  {
    name: 'Doi Tung',
    origin: 'Thailand · Chiang Rai',
    award: 'COE',
    credential: 'Cup of Excellence Thailand 2024 · Rank 24',
    notes: ['Orange', 'Dried berries', 'Stone fruit'],
    spec: 'Gayo · Natural · 1,150 m',
    price: 'AED 125',
  },
  {
    name: 'Thageini Supernatural',
    origin: 'Kenya · Nyeri',
    award: 'ACT',
    credential: 'ACT Auction Winner 2026',
    notes: ['Strawberry jam', 'Pineapple', 'Caramel'],
    spec: 'SL28 · Supernatural · 1,700–1,800 m',
    price: 'AED 130',
  },
  {
    name: 'Daki Farm',
    origin: 'Kenya · Kiambu',
    award: 'ACT',
    credential: 'ACT Auction Winner 2026',
    notes: ['Ripe plum', 'Dried fig', 'Caramel'],
    spec: 'SL28, SL34 · Fully washed · 1,979 m',
    price: 'AED 115',
  },
  {
    name: 'El Fuerte',
    origin: 'Bolivia · Samaipata',
    award: 'PCA',
    credential: 'Los Rodriguez Col. No. 3 · Rank 6',
    notes: ['Cheesecake', 'Caramel', 'Pecan', 'Prune'],
    spec: 'SL34 · Natural lactic · 1,600 m',
    price: 'AED 200',
  },
];

const SUMMARY: { award: Award; count: number }[] = [
  { award: 'COE', count: 3 },
  { award: 'GCA', count: 2 },
  { award: 'ACT', count: 2 },
  { award: 'PCA', count: 1 },
];

function LotCard({ lot, i }: { lot: Lot; i: number }) {
  const ribbon = AWARDS[lot.award];
  const flag = flagFor(lot.origin);
  return (
    <article
      data-reveal
      data-reveal-delay={`${80 + i * 60}`}
      className="group relative flex flex-col overflow-hidden rounded-[5px] border-2 border-black bg-[#FBF5EA] text-[#202223] shadow-[3px_3px_0_rgba(0,0,0,0.3)] transition-transform duration-200 hover:-translate-y-[3px]"
    >
      {/* competition ribbon */}
      <div
        className="flex items-center justify-between gap-2 border-b-2 border-black px-3 py-1.5 font-stamp text-[9.5px] font-bold uppercase tracking-[0.1em]"
        style={{ backgroundColor: ribbon.bg, color: ribbon.text }}
      >
        <span className="truncate">{ribbon.label}</span>
        <SparkleMark size={11} color={ribbon.text} className="shrink-0 opacity-80" />
      </div>

      <div className="flex flex-1 flex-col p-4">
        {/* origin */}
        <div className="mb-1 inline-flex items-center gap-1.5 font-stamp text-[10px] uppercase tracking-[0.07em] text-[#45494B]">
          {flag && <CountryFlag colors={flag} />}
          <span className="truncate">{lot.origin}</span>
        </div>

        {/* name */}
        <h3 className="font-display text-[20px] uppercase leading-[0.98] text-black">{lot.name}</h3>

        {/* credential */}
        <p className="mt-1.5 text-[11.5px] leading-snug text-[#45494B]">{lot.credential}</p>

        {/* tasting notes */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {lot.notes.map(n => (
            <StampTag key={n} tone="muted" dotColor={flavourColor(n)}>
              {n}
            </StampTag>
          ))}
        </div>

        {/* spec + price */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <span className="font-stamp text-[8.5px] uppercase leading-tight tracking-[0.06em] text-black/50">
            {lot.spec}
          </span>
          <span className="shrink-0 font-display text-[15px] leading-none text-[#334FB4]">
            {lot.price}
            <span className="ml-0.5 font-stamp text-[8px] text-black/45">/200g</span>
          </span>
        </div>
      </div>
    </article>
  );
}

export default function HonoursWall() {
  return (
    <section className="relative overflow-hidden bg-[#202223] text-[#FBF5EA]">
      {/* gold hairlines top/bottom */}
      <div aria-hidden="true" className="h-[3px] w-full bg-[#F6B50B]" />

      {/* faint starfield / dust */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#FBF5EA 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-24">
        {/* header */}
        <div data-reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <ArabicKicker ar="مجموعة النخبة" en="The Nobility Collection" dark />
            <h2 className="mt-1 flex items-start gap-3 font-display text-[36px] uppercase leading-[0.95] sm:text-[52px] md:text-[60px]">
              Award-winning
              <br className="hidden sm:block" /> coffees.
              <SparkleMark size={22} className="mt-2 hidden text-[#F6B50B] sm:inline-block" />
            </h2>
          </div>
          <p className="max-w-[420px] text-[15px] leading-[1.7] text-white/70 md:text-right">
            Eight competition lots from six origins — Cup of Excellence rankings, Global Coffee
            Awards MENA golds and ACT auction winners, blind-cupped by expert juries and roasted
            in Dubai. Rare micro-lots, 200g bags, while they last.
          </p>
        </div>

        {/* award-body summary */}
        <div data-reveal data-reveal-delay="80" className="mb-10 flex flex-wrap gap-2.5">
          {SUMMARY.map(({ award, count }) => {
            const a = AWARDS[award];
            return (
              <span
                key={award}
                className="inline-flex items-center gap-2 rounded-[4px] border-2 border-white/15 bg-white/[0.04] px-3 py-1.5"
              >
                <span
                  className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-display text-[11px] leading-none"
                  style={{ backgroundColor: a.bg, color: a.text }}
                >
                  {count}
                </span>
                <span className="font-stamp text-[10.5px] uppercase tracking-[0.07em] text-white/85">
                  {a.label}
                </span>
              </span>
            );
          })}
        </div>

        {/* lots grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LOTS.map((lot, i) => (
            <LotCard key={lot.name} lot={lot} i={i} />
          ))}
        </div>

        {/* footer ribbon + CTA */}
        <div data-reveal className="mt-14 flex flex-col gap-8 border-t border-white/15 pt-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {[
              { num: '8', label: 'Competition lots' },
              { num: '6', label: 'Origins' },
              { num: '4', label: 'Competitions' },
              { num: 'Dubai', label: 'Roasted in-house' },
            ].map(f => (
              <div key={f.label}>
                <div className="font-display text-[30px] leading-none text-[#F6B50B] sm:text-[34px]">
                  {f.num}
                </div>
                <div className="mt-1.5 font-stamp text-[10px] uppercase tracking-[0.08em] text-white/55">
                  {f.label}
                </div>
              </div>
            ))}
          </div>
          <StampButton href="/#shop-coffee" tone="gold" size="md">
            Explore the Nobility collection
          </StampButton>
        </div>
      </div>

      <div aria-hidden="true" className="h-[3px] w-full bg-[#F6B50B]" />
    </section>
  );
}
