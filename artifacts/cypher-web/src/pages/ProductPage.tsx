import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import {
  Check,
  Coffee,
  Heart,
  QrCode,
  RotateCcw,
  Star,
  X,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import CoffeeProductCard from '@/components/CoffeeProductCard';
import { StampButton } from '@/components/StampButton';
import BnplNote from '@/components/BnplNote';
import StickyBuyBar from '@/components/StickyBuyBar';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { ArabicKicker, RoasterStamp, StampTag, CountryFlag } from '@/components/RoasterStamp';
import {
  BotanicalCoffeeBranch,
  PrintRosetteSeal,
  ScallopEdge,
  SparkleMark,
} from '@/components/PrintAccents';
import {
  CAPSULES_MACHINES_PRODUCTS,
  FREE_SHIPPING_THRESHOLD,
  formatDhs,
  WEIGHT_OPTIONS,
  type GrindOption,
  type WeightOption,
} from '@/lib/catalog';
import { QUIZ_COFFEES } from '@/lib/coffeeQuiz';
import { flavourColor, flagFor } from '@/lib/originFlavour';

type BrewKey = 'espresso' | 'v60' | 'french-press';

const BREW_GUIDES: Record<BrewKey, {
  label: string;
  dose: string;
  water: string;
  ratio: string;
  temperature: string;
  grind: string;
  time: string;
  steps: string[];
}> = {
  espresso: {
    label: 'Espresso',
    dose: '18 g',
    water: '36 g out',
    ratio: '1:2',
    temperature: '93°C',
    grind: 'Fine · adjust to flow',
    time: '28–32 sec',
    steps: ['Purge and dry the basket.', 'Distribute evenly; tamp level.', 'Pull to 36 g, then taste before adjusting.'],
  },
  v60: {
    label: 'V60',
    dose: '15 g',
    water: '250 g',
    ratio: '1:16.7',
    temperature: '94°C',
    grind: 'Medium-fine · table salt',
    time: '2:45–3:15',
    steps: ['Rinse the filter and warm your brewer.', 'Bloom with 45 g water for 35 seconds.', 'Pour slowly in circles to 250 g; let draw down.'],
  },
  'french-press': {
    label: 'French press',
    dose: '20 g',
    water: '300 g',
    ratio: '1:15',
    temperature: '93°C',
    grind: 'Coarse · cracked pepper',
    time: '4 min',
    steps: ['Add grounds and pour all the water.', 'Stir gently after 1 minute; replace the lid.', 'At 4 minutes, press slowly and serve straight away.'],
  },
};

const GRINDS: GrindOption[] = ['Whole Bean', 'Espresso', 'Pour Over / V60', 'French Press'];

const notesMeta: Record<string, { tone: 'green' | 'cobalt' | 'gold'; detail: string; intensity: number }> = {
  Blueberry: { tone: 'cobalt', detail: 'Juicy, ripe fruit', intensity: 4 },
  Jasmine: { tone: 'green', detail: 'Lifted floral aroma', intensity: 3 },
  'Dark Chocolate': { tone: 'gold', detail: 'Long, cocoa finish', intensity: 3 },
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function asGrind(value: string): GrindOption {
  if (value === 'Filter') return 'Pour Over / V60';
  return value as GrindOption;
}

/**
 * Map a coffee to Cypher's real three-line system (founder interview):
 * Headstart (84–86, entry) · Coffisticated (85–88) · Nobility (nano lots, auction,
 * experimental fermentations). Keeps each PDP tied to the authentic range.
 */
function cypherLine(coffee: { tags?: string[]; badge?: string | null; origin?: string }) {
  const badge = (coffee.badge ?? '').toUpperCase();
  const tags = coffee.tags ?? [];
  if (/AWARD|MICRO|EXPERIMENTAL|LIMITED|NANO|AUCTION/.test(badge)) {
    return { name: 'Nobility', detail: 'Nano lots · auction · experimental', accent: '#9A5FC0' };
  }
  if (tags.includes('single')) {
    return { name: 'Coffisticated', detail: 'Cup score 85–88', accent: '#334FB4' };
  }
  return { name: 'Headstart', detail: 'Cup score 84–86', accent: '#00B18F' };
}

/**
 * Designed gallery panels — give every coffee the same multi-view depth as the
 * flagship, built from its real data (notes, origin, process) instead of stock
 * photos we don't have. Clearly designed cards, never faux photography.
 */
function StagePanel({
  kind,
  coffee,
  accent,
}: {
  kind: 'flavour' | 'brew';
  coffee: { name: string; notes: string[]; origin: string; process: string };
  accent: string;
}) {
  const origin = coffee.origin.replace(/^Single Origin · /, '');
  const roast = coffee.process.split('·')[1]?.trim() ?? 'Specialty';
  if (kind === 'flavour') {
    return (
      <div className="relative z-[1] w-full max-w-[430px] border-2 border-black bg-[#FBF5EA] p-6 shadow-[8px_10px_0_rgba(0,0,0,.15)] sm:p-7">
        <div className="flex items-center justify-between">
          <span className="font-stamp text-[10px] uppercase tracking-[.14em] text-[#45494B]">In the cup</span>
          <SparkleMark size={16} color={accent} className="text-black" />
        </div>
        <h3 className="mt-3 font-display text-[26px] uppercase leading-[0.98] text-black sm:text-[30px]">
          Flavour notes
        </h3>
        <div className="mt-5 space-y-2.5">
          {coffee.notes.map(note => (
            <div key={note} className="flex items-center gap-3 border-b border-black/12 pb-2.5">
              <span className="h-2.5 w-2.5 rounded-full border border-black" style={{ backgroundColor: flavourColor(note) }} aria-hidden="true" />
              <span className="font-display text-[18px] uppercase tracking-tight text-black">{note}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]">
          {origin} · {roast} roast
        </p>
      </div>
    );
  }
  const recipe = [
    ['Ratio', '1 : 16'],
    ['Dose', '15 g coffee'],
    ['Water', '240 g · 94°C'],
    ['Grind', 'Medium'],
    ['Time', '2:30 – 3:00'],
  ];
  return (
    <div className="relative z-[1] w-full max-w-[430px] border-2 border-black bg-[#FBF5EA] p-6 shadow-[8px_10px_0_rgba(0,0,0,.15)] sm:p-7">
      <div className="flex items-center justify-between">
        <span className="font-stamp text-[10px] uppercase tracking-[.14em] text-[#45494B]">Pour-over</span>
        <Coffee className="h-5 w-5" style={{ color: accent }} strokeWidth={2.2} />
      </div>
      <h3 className="mt-3 font-display text-[26px] uppercase leading-[0.98] text-black sm:text-[30px]">
        How we brew it
      </h3>
      <div className="mt-5 divide-y divide-black/12 border-y border-black/15">
        {recipe.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between py-2.5">
            <span className="font-stamp text-[10.5px] uppercase tracking-[.1em] text-[#45494B]">{k}</span>
            <span className="font-display text-[17px] uppercase tracking-tight text-black">{v}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12.5px] leading-[1.5] text-[#45494B]">
        A starting point — dial grind and time to taste.
      </p>
    </div>
  );
}

function MethodGear({ method }: { method: BrewKey }) {
  const { addItem } = useCart();
  const item = method === 'espresso'
    ? CAPSULES_MACHINES_PRODUCTS.find(product => product.id === 'mach-jl05')
    : method === 'v60'
      ? CAPSULES_MACHINES_PRODUCTS.find(product => product.id === 'cap-drip-box')
      : undefined;
  const itemImage = item?.id === 'mach-jl05'
    ? 'https://www.bycypher.com/cdn/shop/files/JL05BWITHCYPHERLOGOANDCANNISTER.png?v=1775478687&width=720'
    : item?.img;
  if (!item) {
    return (
      <div className="mt-5 border border-black/20 bg-[#F4EBDB] p-4 sm:p-5" data-testid="gear-recommendation-french-press">
        <p className="font-stamp text-[10px] uppercase tracking-[.12em] text-[#334FB4]">Gear note · not for sale here</p>
        <p className="mt-2 text-sm leading-relaxed text-[#303333]">
          A sturdy 350 ml French press with a fine mesh filter is all you need. We don’t currently list a French press in the Cypher shop.
        </p>
      </div>
    );
  }
  return (
    <div className="mt-5 grid grid-cols-[76px_1fr_auto] items-center gap-4 border border-black/20 bg-[#F4EBDB] p-3 sm:p-4" data-testid={`brew-gear-${method}`}>
      <div className="flex h-[76px] items-center justify-center bg-[#00B18F]">
        <img src={itemImage} alt="" className="h-full w-full object-contain p-2" loading="lazy" />
      </div>
      <div>
        <p className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#334FB4]">Available in the shop</p>
        <h3 className="mt-1 font-display text-sm uppercase leading-tight">{item.name}</h3>
        <p className="mt-1 text-xs text-[#45494B]">{formatDhs(item.price)}</p>
      </div>
      <button
        type="button"
        data-testid={`button-gear-add-${method}`}
        onClick={() => addItem({
          key: `${item.id}-default`,
          productId: item.id,
          name: item.name,
          image: itemImage ?? item.img,
          unitPrice: item.price,
          variantLabel: item.options?.[0] ?? item.subCategory,
          category: item.category,
        })}
        className="min-h-11 rounded-[3px] border-2 border-black bg-black px-3 font-stamp text-xs uppercase tracking-[.03em] text-[#F4EBDB] shadow-[2px_2px_0_rgba(0,0,0,0.9)] transition-transform duration-100 hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] focus-visible:ring-offset-2"
      >
        Quick add
      </button>
    </div>
  );
}

export default function ProductPage() {
  const params = useParams<{ slug?: string }>();
  const { addItem } = useCart();
  const coffee = useMemo(
    () => QUIZ_COFFEES.find(product =>
      slugify(product.name) === params.slug?.toLowerCase() ||
      product.id.replace(/^coffee-/, '') === params.slug?.toLowerCase()
    ),
    [params.slug],
  );
  const [weight, setWeight] = useState<WeightOption>('250g');
  const [grind, setGrind] = useState<GrindOption>('Whole Bean');
  const [subscription, setSubscription] = useState(false);
  const [activeBrew, setActiveBrew] = useState<BrewKey>('espresso');
  const [demoOpen, setDemoOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [demoGrind, setDemoGrind] = useState('Espresso');
  const [demoDose, setDemoDose] = useState('18');
  const [demoRating, setDemoRating] = useState(0);
  const [added, setAdded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [coffee?.id]);

  useEffect(() => {
    if (!coffee) return;

    const previousTitle = document.title;
    const metaUpdates: Array<{ element: HTMLMetaElement; previous: string | null; created: boolean }> = [];
    const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      const created = !element;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      metaUpdates.push({ element, previous: element.getAttribute('content'), created });
      element.setAttribute('content', content);
    };

    document.title = `${coffee.name} Coffee | Cypher Urban Roastery`;
    setMeta('meta[name="description"]', 'name', 'description', coffee.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', `${coffee.name} Coffee | Cypher Urban Roastery`);
    setMeta('meta[property="og:description"]', 'property', 'og:description', coffee.description);
    setMeta('meta[property="og:image"]', 'property', 'og:image', coffee.img);
    setMeta('meta[property="og:url"]', 'property', 'og:url', window.location.href);

    return () => {
      document.title = previousTitle;
      for (const { element, previous, created } of metaUpdates) {
        if (created) element.remove();
        else if (previous !== null) element.setAttribute('content', previous);
        else element.removeAttribute('content');
      }
    };
  }, [coffee]);

  if (!coffee) {
    return (
      <div className="min-h-[100dvh] bg-[#F4EBDB] text-black">
        <SiteHeader />
        <main className="mx-auto max-w-4xl px-5 py-24 text-center">
          <p className="font-stamp text-xs uppercase tracking-[.15em] text-[#334FB4]">Coffee file not found</p>
          <h1 className="mt-4 text-4xl">THIS BAG IS OFF THE SHELF.</h1>
          <p className="mx-auto mt-4 max-w-md text-[#45494B]">Try another coffee from the roastery, or take the quiz to find your next cup.</p>
          <div className="mt-8 flex justify-center">
            <StampButton href="/" tone="ink" size="md">Back to the roastery</StampButton>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const isGuji = coffee.id === 'coffee-guji';
  const currentWeight = WEIGHT_OPTIONS.find(option => option.id === weight) ?? WEIGHT_OPTIONS[0];
  const oneTimePrice = Math.round(coffee.basePrice250g * currentWeight.multiplier);
  const subPrice = Number((oneTimePrice * 0.9).toFixed(2));
  const activePrice = subscription ? subPrice : oneTimePrice;
  const pricePerKg = weight === '1kg' ? activePrice : Math.round(activePrice * 4);
  const gallery = isGuji
    ? [
        {
          src: 'https://www.bycypher.com/cdn/shop/files/GUJI2026AUG_1.png?v=1786603331&width=1080',
          label: '250g coffee bag',
          alt: 'Guji Ethiopia 250g coffee bag by Cypher Urban Roastery',
        },
        {
          src: 'https://www.bycypher.com/cdn/shop/files/GUJIFLAVOURNOTESAUG2026.png?v=1786603350&width=900',
          label: 'Flavour notes',
          alt: 'Guji Ethiopia tasting notes card',
        },
        {
          src: 'https://www.bycypher.com/cdn/shop/files/GUJIBREWINGGUIDEDEC2024.png?v=1763623344&width=900',
          label: 'Brew guide',
          alt: 'Guji Ethiopia brewing guide card',
        },
      ]
    : [
        { src: coffee.img, label: 'Coffee bag', alt: `${coffee.name} coffee bag` },
        { panel: 'flavour' as const, label: 'Flavour notes', alt: '' },
        { panel: 'brew' as const, label: 'How to brew', alt: '' },
      ];
  const activeImage = gallery[activeImageIndex] ?? gallery[0];
  const details = isGuji ? [
    ['Origin', 'Ethiopia'],
    ['Region', 'Guji'],
    ['Producer / farm', 'Details not published'],
    ['Altitude', '1,900–2,200 masl'],
    ['Varietal', 'Heirloom'],
    ['Process', 'Natural'],
    ['Harvest', '2026 harvest¹'],
    ['Roast level', 'Light–medium'],
    ['Recent roast date', 'Demo date · 12 Dec 2026'],
  ] : [
    ['Origin', coffee.origin.replace(/^Single Origin · /, '')],
    ['Region', 'Details not published'],
    ['Producer / farm', 'Details not published'],
    ['Altitude', 'Details not published'],
    ['Varietal', 'Details not published'],
    ['Process', coffee.process.split('·')[0].trim()],
    ['Harvest', 'Details not published'],
    ['Roast level', coffee.process.split('·')[1]?.trim() ?? 'Details not published'],
    ['Recent roast date', 'Demo date · 12 Dec 2026'],
  ];
  const related = QUIZ_COFFEES.filter(item => item.id !== coffee.id).slice(0, 3);
  const brew = BREW_GUIDES[activeBrew];
  const line = cypherLine(coffee);

  const handleAdd = () => {
    addItem({
      key: `${coffee.id}-${weight}-${grind}-${subscription ? 'sub' : 'once'}`,
      productId: coffee.id,
      name: coffee.name,
      image: coffee.img,
      unitPrice: activePrice,
      variantLabel: `${weight} · ${grind}`,
      isSubscription: subscription,
      category: 'coffee',
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const reorderDemo = () => {
    addItem({
      key: `${coffee.id}-250g-${asGrind(demoGrind)}-once`,
      productId: coffee.id,
      name: coffee.name,
      image: coffee.img,
      unitPrice: coffee.basePrice250g,
      variantLabel: `250g · ${asGrind(demoGrind)}`,
      category: 'coffee',
    });
    setDemoOpen(false);
  };

  return (
    <div className="cypher-print-product min-h-[100dvh] bg-[#F4EBDB] text-black pb-20 lg:pb-0">
      <SiteHeader />
      <main>
        <div className="border-b border-black/15 bg-[#FBF5EA] px-4 py-3 sm:px-7">
          <div className="mx-auto flex max-w-[1360px] items-center gap-2 font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]">
            <Link href="/" className="hover:text-[#334FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]">Roastery</Link>
            <span aria-hidden="true">/</span><span>Coffee</span><span aria-hidden="true">/</span>
            <span className="text-black" data-testid="text-product-name-breadcrumb">{coffee.name}</span>
          </div>
        </div>

        <section className="mx-auto grid max-w-[1360px] grid-cols-1 gap-0 lg:grid-cols-[1.03fr_.97fr] lg:gap-12 lg:px-7 lg:py-9" data-testid="product-purchase-area">
          <div className="relative order-2 flex min-h-[350px] flex-col bg-[#00B18F] sm:min-h-[500px] lg:order-1 lg:min-h-[640px]">
            <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2 sm:left-6 sm:top-6">
              {coffee.badge && <StampTag tone={coffee.badgeTone === 'new' ? 'cobalt' : 'ink'}>{coffee.badge}</StampTag>}
              <StampTag tone="muted">{coffee.process.split('·')[0].trim()}</StampTag>
            </div>
            <div className="absolute right-4 top-4 z-10 font-arabic text-xl font-bold text-black/80 sm:right-6 sm:top-6" lang="ar" dir="rtl">قهوة اليوم</div>
            <div className="absolute inset-x-0 top-[45%] h-[76px] -rotate-[8deg] border-y border-black/15 bg-[#F6B50B]" />
            {/* Engraved screen-print sunburst — the radiating-sun motif from Cypher's bag labels */}
            <svg aria-hidden="true" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full text-black/[0.17]">
              <g fill="none" stroke="currentColor">
                {Array.from({ length: 25 }).map((_, i) => {
                  const a = Math.PI * (i / 24);
                  return <line key={i} x1="200" y1="300" x2={200 - Math.cos(a) * 420} y2={300 - Math.sin(a) * 420} strokeWidth="0.8" />;
                })}
                <circle cx="200" cy="300" r="150" strokeWidth="1.2" strokeDasharray="1.5 4" />
              </g>
            </svg>
            <div className="relative flex flex-1 items-center justify-center px-8 pb-7 pt-16">
              {'panel' in activeImage && activeImage.panel ? (
                <StagePanel kind={activeImage.panel} coffee={coffee} accent={line.accent} />
              ) : (
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="relative z-[1] max-h-[390px] w-full max-w-[430px] object-contain drop-shadow-[8px_10px_0_rgba(0,0,0,.15)]"
                  data-testid="img-product-main"
                />
              )}
              <div className="absolute bottom-5 left-5 z-10 hidden sm:block">
                <RoasterStamp origin={coffee.origin} process={coffee.process} />
              </div>
              <div className="absolute bottom-5 right-5 z-10 hidden sm:block">
                <PrintRosetteSeal
                  idSuffix={`product-${coffee.id}`}
                  sizeClass="w-[86px] h-[86px] md:w-[96px] md:h-[96px]"
                  centerLabel="CYP"
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 border-t border-black/20 bg-[#FBF5EA]/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-stamp text-[10px] uppercase tracking-[.1em]">A fresh bag, from Dubai</span>
              <div className="flex flex-wrap items-center gap-2" aria-label="Product image gallery">
                {gallery.map((image, index) => (
                  <button
                    key={image.label}
                    type="button"
                    aria-label={`Show ${image.label}`}
                    aria-pressed={activeImageIndex === index}
                    data-testid={`button-gallery-${index + 1}`}
                    onClick={() => setActiveImageIndex(index)}
                    className={`flex min-h-10 items-center gap-2 border px-2 py-1 text-left font-stamp text-[9px] uppercase tracking-[.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] ${
                      activeImageIndex === index ? 'border-black bg-[#00B18F]' : 'border-black/25 bg-[#FBF5EA] hover:border-black'
                    }`}
                  >
                    {'panel' in image && image.panel ? (
                      <span
                        className="flex h-7 w-7 items-center justify-center border border-black/30 bg-[#F4EBDB]"
                        aria-hidden="true"
                      >
                        {image.panel === 'flavour'
                          ? <SparkleMark size={13} color={line.accent} className="text-black" />
                          : <Coffee className="h-3.5 w-3.5 text-black" strokeWidth={2.2} />}
                      </span>
                    ) : (
                      <img src={image.src} alt="" className="h-7 w-7 object-contain" loading="lazy" />
                    )}
                    <span>{image.label}</span>
                  </button>
                ))}
                <span className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]" data-testid="text-gallery-count">
                  {String(activeImageIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 px-5 pb-8 pt-7 sm:px-8 lg:order-2 lg:px-0 lg:py-3">
            <ArabicKicker ar="من المحمصة" en="Dubai roasted · single origin" />
            <div className="mt-2.5 inline-flex items-center gap-2 border-2 border-black bg-[#FBF5EA] px-2.5 py-1 shadow-[2px_2px_0_rgba(0,0,0,0.9)]" data-testid="cypher-line-badge">
              <span className="h-2.5 w-2.5 rounded-full border border-black" style={{ backgroundColor: line.accent }} aria-hidden="true" />
              <span className="font-stamp text-[10.5px] uppercase tracking-[.06em] text-black">Cypher line · {line.name}</span>
              <span className="font-stamp text-[10.5px] uppercase tracking-[.04em] text-[#45494B]">· {line.detail}</span>
            </div>
            <div className="mt-3 flex items-start justify-between gap-4">
              <div>
                <h1 className="text-[38px] leading-[.95] sm:text-[56px]" data-testid="text-product-title">{coffee.name}</h1>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#303333]">{coffee.description}</p>
              </div>
              <span className="hidden shrink-0 border border-black/20 bg-[#FBF5EA] px-2 py-1 font-stamp text-[10px] sm:inline-block">CYPHER / {coffee.sku.split('-')[1]}</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-y border-black/15 py-3">
              <span className="inline-flex items-center gap-1.5 font-bold" aria-label={`Rated ${coffee.rating.toFixed(1)} out of 5 from ${coffee.reviewCount} ratings`}>
                <Star size={16} className="fill-[#F6B50B] text-black" />
                <span data-testid="text-rating">{coffee.rating.toFixed(1)}</span>
              </span>
              <span className="text-sm text-[#45494B]">{coffee.reviewCount} ratings</span>
              <span className="h-4 w-px bg-black/20" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-1.5">
                {flagFor(coffee.origin) && (
                  <CountryFlag colors={flagFor(coffee.origin)!} className="h-[13px] w-[19px]" />
                )}
                <StampTag tone="cobalt">{coffee.origin.replace(/^Single Origin · /, '')}</StampTag>
                <StampTag tone="green">{coffee.process.split('·')[0].trim()}</StampTag>
                <StampTag tone="gold">{coffee.process.split('·')[1]?.trim() || 'Roast details'}</StampTag>
              </div>
            </div>
            <p className="mt-1 text-[10px] text-[#45494B]">Catalog rating shown as demo aggregate</p>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <label className="font-display text-[13px] uppercase" id="weight-label">Choose your bag</label>
                <span className="font-stamp text-[10px] uppercase tracking-[.08em] text-[#45494B]">Roasted to order</span>
              </div>
              <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="weight-label">
                {WEIGHT_OPTIONS.map(option => {
                  const amount = Math.round(coffee.basePrice250g * option.multiplier);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={weight === option.id}
                      data-testid={`button-weight-${option.id}`}
                      onClick={() => setWeight(option.id)}
                      className={`flex min-h-[66px] items-center justify-between rounded-[3px] border-2 border-black px-3.5 py-2 text-left transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] focus-visible:ring-offset-2 ${weight === option.id ? 'bg-[#00B18F] translate-x-[2px] translate-y-[2px] shadow-none' : 'bg-[#FBF5EA] shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'}`}
                    >
                      <span>
                        <span className="block font-display text-sm uppercase">{option.label}</span>
                        <span className="mt-0.5 block text-xs text-[#303333]">{formatDhs(amount)} · {formatDhs(option.id === '1kg' ? amount : amount * 4)}/kg</span>
                      </span>
                      {weight === option.id && <Check size={17} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <span className="mb-2 block font-display text-[13px] uppercase" id="grind-label">How should we grind it?</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-labelledby="grind-label">
                {GRINDS.map(option => {
                  const label = option === 'Pour Over / V60' ? 'Filter' : option;
                  const active = grind === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      data-testid={`button-grind-${slugify(option)}`}
                      onClick={() => setGrind(option)}
                      className={`flex min-h-11 items-center justify-center gap-1.5 rounded-[3px] border-2 border-black px-2 text-center font-stamp text-xs uppercase tracking-[.04em] transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] focus-visible:ring-offset-2 ${active ? 'bg-[#00B18F] text-black translate-x-[2px] translate-y-[2px] shadow-none' : 'bg-[#FBF5EA] text-[#303333] shadow-[2px_2px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'}`}
                    >
                      {active && <Check size={13} aria-hidden="true" />}{label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 text-xs text-[#45494B]">Choose whole bean to grind fresh at home.</p>
            </div>

            <div className="mt-4 border-2 border-black bg-[#FBF5EA] p-3">
              <div className="grid grid-cols-2 gap-2">
                <button type="button" aria-pressed={!subscription} data-testid="button-purchase-once" onClick={() => setSubscription(false)} className={`min-h-[42px] rounded-[2px] border-2 border-black px-2 font-stamp text-xs uppercase tracking-[.03em] transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] ${!subscription ? 'bg-black text-[#FBF5EA] translate-x-[1px] translate-y-[1px]' : 'bg-[#FBF5EA] text-[#303333] hover:-translate-y-[1px]'}`}>
                  One-time <span className="ml-1 tabular-nums">{formatDhs(oneTimePrice)}</span>
                </button>
                <button type="button" aria-pressed={subscription} data-testid="button-purchase-subscription" onClick={() => setSubscription(true)} className={`min-h-[42px] rounded-[2px] border-2 border-black px-2 font-stamp text-xs uppercase tracking-[.03em] transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] ${subscription ? 'bg-[#00B18F] text-black translate-x-[1px] translate-y-[1px]' : 'bg-[#FBF5EA] text-[#303333] hover:-translate-y-[1px]'}`}>
                  Subscribe · save 10% <span className="ml-1 tabular-nums">{formatDhs(subPrice)}</span>
                </button>
              </div>
              <p className="mt-2 text-center text-[11px] text-[#45494B]">Both prices shown for {weight}; subscription option can be changed in cart.</p>
            </div>

            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#45494B]">{subscription ? 'Club price · 10% saved' : `${weight} bag`}</p>
                <p className="mt-0.5 font-display text-[27px] tabular-nums" data-testid="text-current-price">{formatDhs(activePrice)}</p>
                <p className="text-xs text-[#45494B]" data-testid="text-price-per-kg">{formatDhs(pricePerKg)} per kg</p>
                <BnplNote amount={activePrice} className="mt-1.5" />
              </div>
              <StampButton as="button" onClick={handleAdd} data-testid="button-product-add-to-cart" tone="ink" size="lg" className="min-h-[52px] flex-1 sm:flex-none sm:min-w-[220px]">
                {added ? <><Check size={17} /> Added to bag</> : 'Add to cart'}
              </StampButton>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-black/15 pt-3 text-xs text-[#303333]" data-testid="text-availability-delivery">
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 bg-[#00B18F] ring-1 ring-black/30" /> Available to order</span>
              <span>Roasted to order · ships in 1–2 days · free over {formatDhs(FREE_SHIPPING_THRESHOLD)}</span>
            </div>
            <Link href={`/subscription?coffee=${encodeURIComponent(coffee.id)}`} data-testid="link-cypher-club-prefill" className="mt-4 flex min-h-11 items-center justify-between border-b-2 border-black pb-2 font-stamp text-xs uppercase tracking-[.04em] transition-colors hover:text-[#334FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]">
              <span>Add to The Cypher Club · save 10%</span>
            </Link>
          </div>
        </section>

        <section className="border-y border-black/15 bg-[#FBF5EA] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-coffee-data">
          <div className="mx-auto max-w-[1240px]">
            <ArabicKicker ar="هوية البن" en="Coffee details" />
            <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="max-w-2xl text-[32px] leading-[.98] sm:text-[48px]">THE FACTS BEHIND<br className="hidden sm:block" /> THE FLAVOUR.</h2>
              <p className="max-w-sm text-sm leading-relaxed text-[#45494B]">We publish what we know and mark what we don’t. No invented farm stories, just a clear cup profile.</p>
            </div>
            <dl className="grid grid-cols-2 border-l border-t border-black/20 sm:grid-cols-3 lg:grid-cols-5">
              {details.map(([label, value]) => (
                <div key={label} className="min-h-[98px] border-b border-r border-black/20 p-3.5 sm:p-4" data-testid={`coffee-detail-${slugify(label)}`}>
                  <dt className="font-stamp text-[9px] uppercase tracking-[.12em] text-[#334FB4]">{label}</dt>
                  <dd className="mt-2 text-[14px] font-bold leading-snug">{value}</dd>
                  {label === 'Recent roast date' && <span className="mt-1 block text-[10px] text-[#45494B]">Sample / demo only</span>}
                </div>
              ))}
            </dl>
            {isGuji && <p className="mt-3 text-xs text-[#45494B]">¹ The app’s existing description identifies this as the 2026 harvest. Producer and farm are not specified on the current official product page.</p>}
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-tasting-notes">
            <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <ArabicKicker ar="مذاق" en="In the cup" />
              <div className="flex items-start gap-2.5">
                <h2 className="text-[34px] leading-[.98] sm:text-[48px]">A LITTLE WILD.<br />A LOT OF CLARITY.</h2>
                <BotanicalCoffeeBranch className="w-8 h-9 text-[#334FB4]/80 mt-1 hidden sm:inline-block" />
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#45494B]">Tasting notes are a map, not a promise. Brew it your way and follow the details that stand out to you.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {coffee.notes.slice(0, 3).map(note => {
                const meta = notesMeta[note] ?? { tone: 'green' as const, detail: 'A defining cup note', intensity: 3 };
                return (
                  <article key={note} className="min-h-[178px] border border-black/20 bg-[#FBF5EA] p-4" data-testid={`tasting-note-${slugify(note)}`}>
                    <div className="flex items-start justify-between gap-2">
                      <StampTag tone="muted" dotColor={flavourColor(note)}>{note}</StampTag>
                      <span className="font-arabic text-base text-[#334FB4]" lang="ar" dir="rtl">نكهة</span>
                    </div>
                    <p className="mt-5 text-sm text-[#45494B]">{meta.detail}</p>
                    <div className="mt-4" role="img" aria-label={`${note} intensity: ${meta.intensity} of 5`}>
                      <div className="mb-1.5 flex justify-between font-stamp text-[9px] uppercase tracking-[.09em]">
                        <span>Intensity</span><span>{meta.intensity}/5</span>
                      </div>
                      <div className="flex gap-1" aria-hidden="true">
                        {[1, 2, 3, 4, 5].map(level => <span key={level} className={`h-2 flex-1 border border-black/25 ${level <= meta.intensity ? 'bg-[#334FB4]' : 'bg-[#F4EBDB]'}`} />)}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="mt-8 border-t border-black/15 pt-6" data-testid="section-intensity-profile">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <h3 className="font-display text-[15px] uppercase">Cup intensity</h3>
              <span className="font-stamp text-[9px] uppercase tracking-[.1em] text-[#45494B]">Illustrative sample · 1 low / 5 high</span>
            </div>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[
                ['Acidity', isGuji ? 4 : 3],
                ['Body', isGuji ? 3 : 3],
                ['Sweetness', isGuji ? 4 : 3],
                ['Bitterness', isGuji ? 2 : 3],
              ].map(([label, value]) => (
                <div key={label} role="img" aria-label={`${label}: ${value} of 5`}>
                  <div className="mb-1.5 flex justify-between font-stamp text-[10px] uppercase tracking-[.08em]">
                    <span>{label}</span><span>{value}/5</span>
                  </div>
                  <div className="flex gap-1" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map(level => (
                      <span key={level} className={`h-2 flex-1 border border-black/25 ${level <= Number(value) ? 'bg-[#00B18F]' : 'bg-[#F4EBDB]'}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative bg-[#334FB4] px-5 py-12 text-[#FBF5EA] sm:px-8 sm:py-16" data-testid="section-brew-guide">
          <ScallopEdge fill="#F4EBDB" position="top" />
          <div className="mx-auto max-w-[1240px]">
            <ArabicKicker ar="طريقة التحضير" en="Brew it your way" onColorBlock />
            <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
              <div>
                <h2 className="text-[35px] leading-[.97] sm:text-[50px]">GOOD COFFEE.<br />YOUR RITUAL.</h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">These are starting-point recommendations, not official roaster specifications. Adjust to your water, grinder and taste.</p>
                <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Choose a brew method">
                  {(Object.keys(BREW_GUIDES) as BrewKey[]).map(key => (
                    <button key={key} type="button" role="tab" aria-selected={activeBrew === key} aria-controls="brew-panel" data-testid={`tab-brew-${key}`} onClick={() => setActiveBrew(key)} className={`min-h-11 border px-4 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B50B] ${activeBrew === key ? 'border-[#F6B50B] bg-[#F6B50B] text-black' : 'border-white/50 text-white hover:bg-white/10'}`}>
                      {BREW_GUIDES[key].label}
                    </button>
                  ))}
                </div>
              </div>
              <div id="brew-panel" role="tabpanel" className="border border-white/40 bg-[#263D91] p-4 sm:p-6" data-testid={`panel-brew-${activeBrew}`}>
                <div className="grid grid-cols-2 border-l border-t border-white/30 sm:grid-cols-3">
                  {[
                    ['Dose', brew.dose], ['Water', brew.water], ['Ratio', brew.ratio],
                    ['Temperature', brew.temperature], ['Grind', brew.grind], ['Brew time', brew.time],
                  ].map(([label, value]) => (
                    <div key={label} className="min-h-[76px] border-b border-r border-white/30 p-3">
                      <p className="font-stamp text-[9px] uppercase tracking-[.12em] text-[#D4E1FF]">{label}</p>
                      <p className="mt-1.5 text-sm font-bold">{value}</p>
                    </div>
                  ))}
                </div>
                <ol className="mt-5 grid gap-3 sm:grid-cols-3">
                  {brew.steps.map((step, index) => <li key={step} className="flex gap-2.5 text-sm leading-relaxed text-white/90"><span className="font-stamp text-xs text-[#F6B50B]">0{index + 1}</span><span>{step}</span></li>)}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="grid bg-[#F6B50B] lg:grid-cols-2" data-testid="section-origin-story">
          <div className="flex min-h-[300px] items-center justify-center border-b border-black/20 p-8 lg:border-b-0 lg:border-r sm:min-h-[400px]">
            <div className="relative flex h-[240px] w-[240px] items-center justify-center border border-black/40 sm:h-[300px] sm:w-[300px]">
              <div className="absolute inset-4 border border-black/25" />
              <div className="relative text-center">
                <span className="font-stamp text-[11px] uppercase tracking-[.18em]">From origin to roast</span>
                <p className="mt-3 font-display text-5xl uppercase leading-none">{isGuji ? 'GUJI' : coffee.name}</p>
                {isGuji && <span className="mt-3 block font-arabic text-2xl" lang="am">ጉጂ</span>}
                <span className="mt-3 block font-stamp text-[10px] uppercase tracking-[.12em]">{isGuji ? 'ETHIOPIA · 1,900–2,200 MASL' : coffee.origin.toUpperCase()}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12 sm:py-16">
            <ArabicKicker ar={isGuji ? 'ኢትዮጵያ' : 'من المحمصة'} en="The origin" />
            <div className="flex items-start gap-2.5">
              <h2 className="max-w-xl text-[34px] leading-[.98] sm:text-[48px]">{isGuji ? <>A LANDSCAPE THAT<br />LEAVES ITS MARK.</> : <>A COFFEE WITH<br />ITS OWN CHARACTER.</>}</h2>
              <SparkleMark size={16} color="#FBF5EA" className="text-black mt-1.5 hidden sm:inline-block" />
            </div>
            {isGuji ? (
              <>
                <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#202223]">
                  Guji is a coffee-growing region in southern Ethiopia, where highland conditions and generations of coffee knowledge shape cups with unmistakable character. This lot is listed as a natural-process Heirloom coffee, grown at 1,900–2,200 metres.
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.75] text-[#202223]">
                  The current product listing doesn’t publish an individual producer or farm, so we won’t guess. What we can share is the cup: {coffee.notes.join(', ')}.
                </p>
                <div className="mt-6 flex flex-wrap gap-2"><StampTag tone="ink">Natural process</StampTag><StampTag tone="muted">Heirloom varietal</StampTag><StampTag tone="cobalt">2026 harvest · app listing</StampTag></div>
              </>
            ) : (
              <>
                <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#202223]">
                  {coffee.description} The details published for this coffee are its {coffee.origin.toLowerCase()} identity and {coffee.process.toLowerCase()} profile.
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.75] text-[#202223]">
                  Producer, farm, and harvest information are not published in the current catalog record. In the cup, look for {coffee.notes.join(', ')}.
                </p>
                <div className="mt-6 flex flex-wrap gap-2"><StampTag tone="ink">{coffee.process.split('·')[0].trim()}</StampTag><StampTag tone="muted">{coffee.origin.replace(/^Single Origin · /, '')}</StampTag><StampTag tone="cobalt">Roasted in Dubai</StampTag></div>
              </>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-qr-demo">
          <div className="grid gap-7 border border-black/25 bg-[#FBF5EA] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div>
              <ArabicKicker ar="امسح واكتشف" en="Bag QR · local demo" />
              <h2 className="text-[30px] leading-none sm:text-[40px]">THE BAG HAS MORE TO SAY.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#45494B]">Try the demo panel: open a brew recipe, save your preferred grind and dose, leave a local rating, or reorder this coffee straight into your cart. Nothing is sent anywhere.</p>
            </div>
            <StampButton as="button" onClick={() => setDemoOpen(true)} data-testid="button-open-bag-demo" tone="green" size="md" className="min-h-12">
              <QrCode size={18} /> Open bag demo
            </StampButton>
          </div>
        </section>

        <section className="bg-[#202223] px-5 py-12 text-[#FBF5EA] sm:px-8 sm:py-16" data-testid="section-reviews">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col justify-between gap-5 border-b border-white/20 pb-6 sm:flex-row sm:items-end">
              <div>
              <ArabicKicker ar="آراء شاربي القهوة" en="Verified review preview · demo" dark />
                <h2 className="text-[32px] sm:text-[46px]">TASTING NOTES FROM SAMPLE REVIEWS.</h2>
              </div>
              <div className="flex items-end gap-3">
                <span className="font-display text-5xl tabular-nums" data-testid="text-review-aggregate">{coffee.rating.toFixed(1)}</span>
                <div className="pb-1">
                  <div className="flex gap-0.5 text-[#F6B50B]" aria-label={`${coffee.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map(star => <Star key={star} size={14} className="fill-current" />)}</div>
                  <p className="mt-1 text-xs text-white/70">{coffee.reviewCount} ratings · demo aggregate</p>
                </div>
              </div>
            </div>
            <p className="mt-5 inline-block border border-[#F6B50B] px-2 py-1 font-stamp text-[10px] uppercase tracking-[.12em] text-[#F6B50B]">Demo content only · illustrative, not verified testimonials</p>
            <div className="mt-5 grid gap-px border border-white/20 bg-white/20 md:grid-cols-3">
              {[
                [`A bright start to the day`, `${coffee.notes[0]} comes through as a lively aroma, then settles into a clean finish.`],
                [`A cup with a little lift`, `On V60, ${coffee.notes[1] ?? coffee.notes[0]} leads; let it cool a little and the sweetness opens up.`],
                [`An espresso worth slowing down for`, `Pulled a little longer than usual. ${coffee.notes[0]} first, ${coffee.notes[2] ?? coffee.notes[1] ?? 'sweetness'} on the finish.`],
              ].map(([title, copy], index) => (
                <article key={title} className="bg-[#202223] p-5 sm:p-6" data-testid={`demo-review-${index + 1}`}>
                  <p className="font-display text-sm uppercase">{title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">“{copy}”</p>
                  <p className="mt-4 font-stamp text-[9px] uppercase tracking-[.1em] text-[#00B18F]">Sample reviewer · demo content</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-pair-it">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <ArabicKicker ar="اختر ما يناسبك" en="Pair it with your brew" />
              <h2 className="text-[32px] sm:text-[44px]">THE RIGHT SETUP.<br className="hidden sm:block" /> THEN ANOTHER BAG.</h2>
            </div>
            <Link href="/" className="inline-flex min-h-10 items-center font-stamp text-xs uppercase tracking-[.04em] underline underline-offset-4 decoration-2 hover:text-[#334FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]">Browse the roastery</Link>
          </div>
          <div className="mt-5 border-l-4 border-[#00B18F] pl-4">
            <p className="font-stamp text-[10px] uppercase tracking-[.1em] text-[#334FB4]">
              Brew companion · {BREW_GUIDES[activeBrew].label}
            </p>
            <MethodGear method={activeBrew} />
          </div>
          <h3 className="mt-9 font-display text-[15px] uppercase">Three coffees to try next</h3>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => <CoffeeProductCard key={item.id} product={item} variant="compact" blockAccent={index === 1 ? 'cobalt' : 'none'} />)}
          </div>
        </section>

        <section className="relative bg-[#00B18F] px-5 py-12 sm:px-8 sm:py-16" data-testid="section-subscription-cta">
          <ScallopEdge fill="#F4EBDB" position="top" />
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <ArabicKicker ar="كل شهر، على مزاجك" en="Coffee that keeps up" />
              <h2 className="max-w-3xl text-[34px] leading-[.96] sm:text-[52px]">MAKE YOUR NEXT CUP A REGULAR.</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#202223]">Choose your rhythm, switch your beans, and save 10% on every Cypher Club coffee order.</p>
            </div>
            <StampButton href="/subscription" data-testid="link-final-subscription" tone="ink" size="lg" className="min-h-14 shrink-0">
              Explore The Cypher Club
            </StampButton>
          </div>
        </section>
      </main>
      <SiteFooter />

      <StickyBuyBar
        name={coffee.name}
        price={activePrice}
        priceNote={`${weight}${subscription ? ' · Club' : ''}`}
        onAdd={handleAdd}
        added={added}
      />

      {demoOpen && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-5" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setDemoOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="bag-demo-title" className="max-h-[92dvh] w-full max-w-[620px] overflow-y-auto border border-black bg-[#F4EBDB] p-5 shadow-[8px_8px_0_rgba(0,0,0,.25)] sm:p-7" data-testid="panel-bag-demo">
            <div className="flex items-start justify-between gap-4 border-b border-black/20 pb-4">
              <div>
                <p className="font-stamp text-[10px] uppercase tracking-[.12em] text-[#334FB4]">Local demo · not connected to a QR service</p>
                <h2 id="bag-demo-title" className="mt-2 text-[28px] leading-none">{coffee.name} / YOUR BREW LOG</h2>
              </div>
              <button type="button" aria-label="Close bag demo" data-testid="button-close-bag-demo" onClick={() => setDemoOpen(false)} className="flex h-10 w-10 shrink-0 items-center justify-center border border-black bg-[#FBF5EA] hover:bg-[#F6B50B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]"><X size={18} /></button>
            </div>
            <div className="mt-5 border-l-4 border-[#334FB4] bg-[#FBF5EA] p-4" data-testid="demo-recipe">
              <div className="flex items-center gap-2"><Coffee size={17} /><h3 className="font-display text-sm uppercase">{BREW_GUIDES[activeBrew].label} recipe</h3></div>
              <p className="mt-2 text-sm leading-relaxed">{BREW_GUIDES[activeBrew].dose} coffee · {BREW_GUIDES[activeBrew].water} water · {BREW_GUIDES[activeBrew].ratio} · {BREW_GUIDES[activeBrew].temperature} · {BREW_GUIDES[activeBrew].time}</p>
              <p className="mt-2 text-xs text-[#45494B]">Recommendation for home brewing. Adjust to taste.</p>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="demo-grind" className="mb-1.5 block font-stamp text-[10px] uppercase tracking-[.1em]">Saved grind</label>
                <select id="demo-grind" value={demoGrind} onChange={event => setDemoGrind(event.target.value)} data-testid="select-demo-grind" className="min-h-11 w-full border border-black/30 bg-[#FBF5EA] px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]">
                  {['Whole Bean', 'Espresso', 'Filter', 'French press'].map(option => <option key={option}>{option}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="demo-dose" className="mb-1.5 block font-stamp text-[10px] uppercase tracking-[.1em]">Dose · grams</label>
                <input id="demo-dose" type="number" min="1" max="60" value={demoDose} onChange={event => setDemoDose(event.target.value)} data-testid="input-demo-dose" className="min-h-11 w-full border border-black/30 bg-[#FBF5EA] px-3 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]" />
              </div>
            </div>
            <button type="button" onClick={() => setSaved(true)} data-testid="button-save-brew-log" className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 border border-black bg-[#00B18F] text-sm font-bold hover:bg-[#F6B50B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]">
              {saved ? <><Check size={16} /> Saved on this device</> : <><Heart size={16} /> Save my grind &amp; dose</>}
            </button>
            <div className="mt-5 border-t border-black/20 pt-4">
              <p className="font-stamp text-[10px] uppercase tracking-[.1em]">Rate this coffee · local demo</p>
              <div className="mt-2 flex gap-1" role="group" aria-label="Rate this coffee">
                {[1, 2, 3, 4, 5].map(value => <button key={value} type="button" aria-label={`Rate ${value} out of 5`} aria-pressed={demoRating === value} data-testid={`button-demo-rating-${value}`} onClick={() => setDemoRating(value)} className="flex h-10 w-10 items-center justify-center border border-black/25 bg-[#FBF5EA] text-black hover:bg-[#F6B50B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4]"><Star size={18} className={value <= demoRating ? 'fill-[#F6B50B]' : ''} /></button>)}
              </div>
              {demoRating > 0 && <p className="mt-2 text-xs text-[#45494B]" role="status" data-testid="status-demo-rating">Your sample rating: {demoRating}/5. Stored only in this page demo.</p>}
            </div>
            <button type="button" onClick={reorderDemo} data-testid="button-demo-reorder" className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 bg-black text-sm font-bold text-[#FBF5EA] hover:bg-[#334FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] focus-visible:ring-offset-2">
              <RotateCcw size={16} /> Reorder 250g · {formatDhs(coffee.basePrice250g)}
            </button>
            <p className="mt-3 text-center text-[10px] text-[#45494B]">Your saved settings and rating are demo-only. Reorder adds a real catalog item to your cart.</p>
          </section>
        </div>
      )}
    </div>
  );
}
