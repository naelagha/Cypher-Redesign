import { useEffect, useMemo, useState } from 'react';
import { track } from '@/lib/analytics';
import { Link } from 'wouter';
import {
  Check,
  Coffee,
  Flame,
  Gift,
  RefreshCw,
  Repeat,
  ShoppingBag,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import { StampButton } from '@/components/StampButton';
import { ArabicKicker, RoasterStamp, StampTag } from '@/components/RoasterStamp';
import { flavourColor } from '@/lib/originFlavour';
import { useCart } from '@/context/CartContext';
import { formatDhs } from '@/lib/catalog';
import {
  AdventureLevel,
  BeanForm,
  BrewMethod,
  computeQuizRecommendations,
  defaultGroundForBrew,
  DrinkStyle,
  FlavourProfile,
  GroundType,
  PurchaseIntent,
  QuizAnswers,
  QuizRecommendation,
  resolveGrindLabel,
} from '@/lib/coffeeQuiz';

const INITIAL_ANSWERS: QuizAnswers = {
  brewMethod: null,
  beanForm: null,
  groundType: 'filter',
  flavour: null,
  drinkStyle: null,
  adventure: null,
  intent: null,
};

const TOTAL_STEPS = 6;

const STEP_THEMES = [
  {
    bg: 'bg-[#3B2140]',
    text: 'text-white',
    subtext: 'text-white/85',
    border: 'border-white/25',
    onColorBlock: true,
    darkKicker: false,
    ar: 'طريقة التحضير',
    en: 'Step 01 · Brew method',
    activeCard: 'bg-[#00B18F] text-black border-2 border-black translate-x-[2px] translate-y-[2px]',
    idleCard: 'bg-[#FBF5EA] text-black border-2 border-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]',
    nextBtn: 'bg-[#00B18F] text-black border-black',
    backBtn: 'bg-transparent border-white text-white hover:-translate-y-[1px]',
  },
  {
    bg: 'bg-[#00B18F]',
    text: 'text-black',
    subtext: 'text-black/80',
    border: 'border-black/20',
    onColorBlock: false,
    darkKicker: false,
    ar: 'حبوب أم مطحونة',
    en: 'Step 02 · Format & grind',
    activeCard: 'bg-[#3B2140] text-white border-2 border-black translate-x-[2px] translate-y-[2px]',
    idleCard: 'bg-[#FBF5EA] text-black border-2 border-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]',
    nextBtn: 'bg-black text-[#FBF5EA] border-black',
    backBtn: 'bg-transparent border-black text-black hover:-translate-y-[1px]',
  },
  {
    bg: 'bg-[#F4EBDB]',
    text: 'text-black',
    subtext: 'text-[#45494B]',
    border: 'border-black/20',
    onColorBlock: false,
    darkKicker: false,
    ar: 'النكهات المفضلة',
    en: 'Step 03 · Flavour profile',
    activeCard: 'bg-[#00B18F] text-black border-2 border-black translate-x-[2px] translate-y-[2px]',
    idleCard: 'bg-[#FBF5EA] text-black border-2 border-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]',
    nextBtn: 'bg-black text-[#FBF5EA] border-black',
    backBtn: 'bg-transparent border-black text-black hover:-translate-y-[1px]',
  },
  {
    bg: 'bg-black',
    text: 'text-[#FBF5EA]',
    subtext: 'text-[#FBF5EA]/80',
    border: 'border-white/20',
    onColorBlock: false,
    darkKicker: true,
    ar: 'كيف تشربها',
    en: 'Step 04 · Serving style',
    activeCard: 'bg-[#F3C13C] text-black border-2 border-white translate-x-[2px] translate-y-[2px]',
    idleCard: 'bg-[#17191A] text-[#FBF5EA] border-2 border-[#FBF5EA] shadow-[3px_3px_0_#00B18F] hover:-translate-y-[1px]',
    nextBtn: 'bg-[#00B18F] text-black border-black',
    backBtn: 'bg-transparent border-[#FBF5EA] text-[#FBF5EA] hover:-translate-y-[1px]',
  },
  {
    bg: 'bg-[#3B2140]',
    text: 'text-white',
    subtext: 'text-white/85',
    border: 'border-white/25',
    onColorBlock: true,
    darkKicker: false,
    ar: 'روح الاستكشاف',
    en: 'Step 05 · Adventure level',
    activeCard: 'bg-[#F3C13C] text-black border-2 border-black translate-x-[2px] translate-y-[2px]',
    idleCard: 'bg-[#FBF5EA] text-black border-2 border-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]',
    nextBtn: 'bg-[#00B18F] text-black border-black',
    backBtn: 'bg-transparent border-white text-white hover:-translate-y-[1px]',
  },
  {
    bg: 'bg-[#00B18F]',
    text: 'text-black',
    subtext: 'text-black/80',
    border: 'border-black/20',
    onColorBlock: false,
    darkKicker: false,
    ar: 'هدفك اليوم',
    en: 'Step 06 · How you want to buy',
    activeCard: 'bg-black text-white border-2 border-black translate-x-[2px] translate-y-[2px]',
    idleCard: 'bg-[#FBF5EA] text-black border-2 border-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]',
    nextBtn: 'bg-[#3B2140] text-[#FBF5EA] border-black',
    backBtn: 'bg-transparent border-black text-black hover:-translate-y-[1px]',
  },
] as const;

const BREW_OPTIONS: { id: BrewMethod; label: string; hint: string }[] = [
  { id: 'espresso', label: 'Espresso machine', hint: 'Home espresso, bean-to-cup, or moka pot' },
  { id: 'filter', label: 'Pour-over or filter', hint: 'V60, Chemex, Kalita, or drip brewer' },
  { id: 'french-press', label: 'French press', hint: 'Full-bodied immersion brewing' },
  { id: 'capsule', label: 'Capsule', hint: 'Fast, consistent daily espresso pods' },
  { id: 'not-sure', label: 'Not sure yet', hint: 'Recommend versatile crowd-pleasers' },
];

const GROUND_OPTIONS: { id: GroundType; label: string; hint: string }[] = [
  { id: 'espresso', label: 'Espresso', hint: 'Fine grind for pressurised extraction' },
  { id: 'filter', label: 'Filter', hint: 'Medium grind for V60 & pour-over' },
  { id: 'french-press', label: 'French press', hint: 'Coarse grind for clean immersion' },
];

const FLAVOUR_OPTIONS: { id: FlavourProfile; label: string; notes: string; tag: string }[] = [
  { id: 'chocolatey', label: 'Chocolatey & nutty', notes: 'Milk chocolate, roasted hazelnut, caramel', tag: 'CLASSIC' },
  { id: 'fruity', label: 'Fruity & floral', notes: 'Blueberry, jasmine, peach, bright citrus', tag: 'VIBRANT' },
  { id: 'balanced', label: 'Balanced & sweet', notes: 'Honey, soft fruit, smooth milk chocolate', tag: 'EVERYDAY' },
  { id: 'bold', label: 'Bold & intense', notes: 'Dark chocolate, deep crema, full body', tag: 'RICH' },
];

const DRINK_OPTIONS: { id: DrinkStyle; label: string; hint: string }[] = [
  { id: 'black', label: 'Black', hint: 'Espresso, Americano, pour-over, or cold brew' },
  { id: 'milk', label: 'With milk', hint: 'Flat white, cappuccino, latte, or cortado' },
];

const ADVENTURE_OPTIONS: { id: AdventureLevel; step: string; label: string; hint: string }[] = [
  { id: 'classic', step: '01', label: 'Classic comforts', hint: 'Dependable, smooth, familiar notes every morning' },
  { id: 'open', step: '02', label: 'Open to new', hint: 'Distinct origins with bright, approachable character' },
  { id: 'experimental', step: '03', label: 'Surprise me / experimental', hint: 'Rare micro-lots, Geishas, and wild fermentations' },
];

const INTENT_OPTIONS: { id: PurchaseIntent; label: string; hint: string; icon: typeof ShoppingBag }[] = [
  { id: 'one-time', label: 'One-time purchase', hint: 'Grab a fresh bag roasted to order', icon: ShoppingBag },
  { id: 'subscription', label: 'Subscription', hint: 'Save 10% on beans or join The Cypher Club', icon: Repeat },
  { id: 'gift', label: 'A gift', hint: 'Memorable specialty bags for someone else', icon: Gift },
];

function isStepComplete(step: number, answers: QuizAnswers): boolean {
  switch (step) {
    case 0:
      return answers.brewMethod !== null;
    case 1:
      return answers.beanForm !== null;
    case 2:
      return answers.flavour !== null;
    case 3:
      return answers.drinkStyle !== null;
    case 4:
      return answers.adventure !== null;
    case 5:
      return answers.intent !== null;
    default:
      return false;
  }
}

interface ResultCardProps {
  recommendation: QuizRecommendation;
  grindLabel: string;
  defaultSubscribe: boolean;
  rating: 'up' | 'down' | null;
  onRate: (value: 'up' | 'down') => void;
  onAddToCart: (rec: QuizRecommendation, isSubscribe: boolean) => void;
}

function QuizResultCard({
  recommendation,
  grindLabel,
  defaultSubscribe,
  rating,
  onRate,
  onAddToCart,
}: ResultCardProps) {
  const [isSubscribe, setIsSubscribe] = useState(defaultSubscribe);
  const [justAdded, setJustAdded] = useState(false);

  const { coffee, badgeLabel, badgeTone, whyThisMatch, tier } = recommendation;
  const basePrice = coffee.basePrice250g;
  const displayPrice = isSubscribe ? Number((basePrice * 0.9).toFixed(2)) : basePrice;

  const posterBg =
    tier === 'best-match'
      ? 'bg-[#00B18F]'
      : tier === 'more-adventurous'
        ? 'bg-[#3B2140]'
        : 'bg-[#F4EBDB]';

  const handleAdd = () => {
    onAddToCart(recommendation, isSubscribe);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article
      data-testid={`card-quiz-result-${tier}`}
      className="flex flex-col border-2 border-black bg-[#FBF5EA] overflow-hidden"
    >
      {/* Colour-blocked poster top */}
      <div className={`relative ${posterBg} border-b-2 border-black px-5 pt-14 pb-6 flex flex-col items-center justify-center min-h-[250px] overflow-hidden`}>
        <div
          aria-hidden="true"
          className="absolute -left-10 -right-10 top-1/2 h-[68px] -translate-y-1/2 -rotate-6 border-y border-black/15 bg-[#F3C13C]/90 pointer-events-none"
        />
        <div className="absolute top-3.5 left-3.5 z-20 bg-[#FBF5EA] p-0.5 border border-black">
          <StampTag tone={badgeTone}>{badgeLabel}</StampTag>
        </div>
        <div className="absolute top-3.5 right-3.5 z-20">
          <StampTag tone="ink">{coffee.packLabel}</StampTag>
        </div>
        <Link
          href={`/coffee/${coffee.id.replace(/^coffee-/, '')}`}
          aria-label={`View ${coffee.name} coffee details`}
          data-testid={`link-quiz-product-image-${tier}`}
          className="relative z-10"
        >
          <img
            src={coffee.img}
            alt={coffee.name}
            className="h-[180px] w-full max-w-[190px] object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>
      </div>

      {/* Details */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="mb-3">
          <RoasterStamp origin={coffee.origin} process={coffee.process} />
        </div>

        <h3 className="font-display text-[26px] uppercase leading-[1.04] text-black mb-2">
          {coffee.name}
        </h3>

        {tier === 'best-match' && (
          <Link
            href={`/coffee/${coffee.id.replace(/^coffee-/, '')}`}
            data-testid="link-quiz-best-match-details"
            className="inline-flex w-fit items-center font-stamp text-[12px] uppercase tracking-[.04em] text-[#0A8A6F] underline underline-offset-4 decoration-2 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] mb-3"
          >
            Explore full coffee profile
          </Link>
        )}

        <div className="flex flex-wrap gap-1.5 mb-4">
          {coffee.notes.slice(0, 3).map(note => (
            <StampTag key={note} tone="muted" dotColor={flavourColor(note)}>
              {note}
            </StampTag>
          ))}
        </div>

        {/* Plain-language match explanation */}
        <div className="border-l-4 border-[#0A8A6F] bg-[#F4EBDB] px-3.5 py-3 mb-5">
          <p className="font-stamp text-[10px] font-bold uppercase tracking-[0.08em] text-[#0A8A6F] mb-1">
            WHY THIS MATCH
          </p>
          <p className="text-[13.5px] leading-[1.55] text-black">
            {whyThisMatch}
          </p>
        </div>

        {/* One-time vs Subscribe & save 10% toggle */}
        <div className="mt-auto">
          <div className="grid grid-cols-2 gap-1 bg-[#F4EBDB] p-1 border border-black/20 mb-4">
            <button
              type="button"
              onClick={() => setIsSubscribe(false)}
              data-testid={`button-quiz-once-${tier}`}
              className={`text-[12px] font-bold py-2 px-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${
                !isSubscribe
                  ? 'bg-black text-white'
                  : 'text-black hover:bg-black/5'
              }`}
            >
              One-time
            </button>
            <button
              type="button"
              onClick={() => setIsSubscribe(true)}
              data-testid={`button-quiz-sub-${tier}`}
              className={`text-[12px] font-bold py-2 px-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${
                isSubscribe
                  ? 'bg-[#3B2140] text-white'
                  : 'text-black hover:bg-black/5'
              }`}
            >
              Subscribe &amp; save 10%
            </button>
          </div>

          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div>
              <span
                className="font-display text-[26px] leading-none text-black tabular-nums"
                data-testid={`text-quiz-price-${tier}`}
              >
                {formatDhs(displayPrice)}
              </span>
              {isSubscribe && (
                <span className="ml-2 text-[12px] line-through text-[#45494B] tabular-nums">
                  {formatDhs(basePrice)}
                </span>
              )}
            </div>
            <span className="font-stamp text-[10px] uppercase text-[#45494B]">
              {grindLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            data-testid={`button-quiz-add-${tier}`}
            className="w-full min-h-[48px] bg-black text-white font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-[#3B2140] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F]"
          >
            {justAdded ? (
              <>
                <Check size={16} /> Added to cart
              </>
            ) : (
              <>
                <ShoppingBag size={16} /> Add to cart
              </>
            )}
          </button>

          {/* Rating row */}
          <div className="mt-4 pt-3.5 border-t border-black/15 flex items-center justify-between gap-2">
            <span className="font-stamp text-[10px] uppercase tracking-[0.06em] text-[#45494B]">
              {rating === 'up'
                ? 'Marked as a good fit'
                : rating === 'down'
                  ? 'Flagged to swap out'
                  : 'Rate this match'}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={`Thumbs up for ${coffee.name}`}
                aria-pressed={rating === 'up'}
                data-testid={`button-rate-up-${tier}`}
                onClick={() => onRate('up')}
                className={`h-8 w-8 border flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${
                  rating === 'up'
                    ? 'bg-[#00B18F] border-black text-black'
                    : 'bg-[#F4EBDB] border-black/25 text-black hover:border-black'
                }`}
              >
                <ThumbsUp size={14} />
              </button>
              <button
                type="button"
                aria-label={`Thumbs down for ${coffee.name}`}
                aria-pressed={rating === 'down'}
                data-testid={`button-rate-down-${tier}`}
                onClick={() => onRate('down')}
                className={`h-8 w-8 border flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${
                  rating === 'down'
                    ? 'bg-[#E23A2E] border-black text-white'
                    : 'bg-[#F4EBDB] border-black/25 text-black hover:border-black'
                }`}
              >
                <ThumbsDown size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function parseInitialQuizState(): { answers: QuizAnswers; showResults: boolean } {
  if (typeof window === 'undefined') {
    return { answers: INITIAL_ANSWERS, showResults: false };
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('results') !== '1') {
    return { answers: INITIAL_ANSWERS, showResults: false };
  }
  const brewParam = params.get('brew') as BrewMethod | null;
  const formParam = params.get('form') as BeanForm | null;
  const grindParam = params.get('grind') as GroundType | null;
  const flavourParam = params.get('flavour') as FlavourProfile | null;
  const drinkParam = params.get('drink') as DrinkStyle | null;
  const adventureParam = params.get('adventure') as AdventureLevel | null;
  const intentParam = params.get('intent') as PurchaseIntent | null;

  return {
    answers: {
      brewMethod: brewParam ?? 'espresso',
      beanForm: formParam ?? 'whole',
      groundType: grindParam ?? defaultGroundForBrew(brewParam ?? 'espresso'),
      flavour: flavourParam ?? 'fruity',
      drinkStyle: drinkParam ?? 'black',
      adventure: adventureParam ?? 'open',
      intent: intentParam ?? 'subscription',
    },
    showResults: true,
  };
}

export default function QuizPage() {
  const { addItem } = useCart();
  const initial = useMemo(() => parseInitialQuizState(), []);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(initial.answers);
  const [showResults, setShowResults] = useState(initial.showResults);
  const [excludedIds, setExcludedIds] = useState<string[]>([]);
  const [ratings, setRatings] = useState<Record<string, 'up' | 'down'>>({});
  const [refinementCount, setRefinementCount] = useState(0);

  const recommendations = useMemo(
    () => computeQuizRecommendations(answers, excludedIds),
    [answers, excludedIds]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = 'Coffee Quiz — Find Your Cypher Match | Cypher Urban Roastery';
    return () => { document.title = prev; };
  }, []);

  useEffect(() => {
    if (showResults) track('quiz_complete', {});
  }, [showResults]);

  const grindLabel = resolveGrindLabel(answers);
  const theme = STEP_THEMES[step];
  const canProceed = isStepComplete(step, answers);

  const handleSelectBrew = (brewMethod: BrewMethod) => {
    setAnswers(prev => ({
      ...prev,
      brewMethod,
      groundType: defaultGroundForBrew(brewMethod),
    }));
  };

  const handleNext = () => {
    if (!canProceed) return;
    if (step < TOTAL_STEPS - 1) {
      setStep(prev => prev + 1);
    } else {
      setShowResults(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
    }
  };

  const handleRetake = () => {
    setAnswers(INITIAL_ANSWERS);
    setStep(0);
    setShowResults(false);
    setExcludedIds([]);
    setRatings({});
    setRefinementCount(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRateCard = (coffeeId: string, value: 'up' | 'down') => {
    setRatings(prev => {
      if (prev[coffeeId] === value) {
        const next = { ...prev };
        delete next[coffeeId];
        return next;
      }
      return { ...prev, [coffeeId]: value };
    });
  };

  const downvotedVisibleIds = recommendations
    .map(r => r.coffee.id)
    .filter(id => ratings[id] === 'down');

  const handleRefineMatches = () => {
    const idsToExclude =
      downvotedVisibleIds.length > 0
        ? [...excludedIds, ...downvotedVisibleIds]
        : [...excludedIds, recommendations[0].coffee.id];
    setExcludedIds(idsToExclude);
    setRefinementCount(prev => prev + 1);
  };

  const handleAddToCart = (rec: QuizRecommendation, isSubscribe: boolean) => {
    const unitPrice = isSubscribe
      ? Number((rec.coffee.basePrice250g * 0.9).toFixed(2))
      : rec.coffee.basePrice250g;

    addItem({
      key: `${rec.coffee.id}-${rec.coffee.packLabel}-${grindLabel}-${isSubscribe ? 'sub' : 'once'}`,
      productId: rec.coffee.id,
      name: rec.coffee.name,
      image: rec.coffee.img,
      unitPrice,
      variantLabel: `${rec.coffee.packLabel} · ${grindLabel}`,
      isSubscription: isSubscribe,
      category: 'coffee',
    });
  };

  const bestMatch = recommendations[0];

  return (
    <main className="cypher-print-quiz min-h-[100dvh] overflow-x-hidden bg-[#F4EBDB] text-black flex flex-col">
      <AnnouncementBar />
      <SiteHeader />

      {!showResults ? (
        <section
          className={`flex-1 ${theme.bg} ${theme.text} transition-colors duration-300 px-5 py-10 sm:px-8 sm:py-14 lg:px-12`}
          data-testid={`quiz-step-${step + 1}`}
        >
          <div className="mx-auto max-w-[960px]">
            {/* Top quiz bar + segmented progress indicator */}
            <div className={`flex flex-wrap items-center justify-between gap-3 pb-5 border-b ${theme.border}`}>
              <ArabicKicker
                ar={theme.ar}
                en={theme.en}
                onColorBlock={theme.onColorBlock}
                dark={theme.darkKicker}
              />
              <span
                className="font-stamp text-[11px] font-bold uppercase tracking-[0.1em]"
                data-testid="text-quiz-progress"
              >
                QUESTION 0{step + 1} / 0{TOTAL_STEPS}
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5 mt-4 mb-9" aria-label={`Step ${step + 1} of ${TOTAL_STEPS}`}>
              {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2.5 rounded-[1px] border-2 border-black transition-colors ${
                    idx <= step ? 'bg-[#F3C13C]' : 'bg-[#FBF5EA]/40'
                  }`}
                />
              ))}
            </div>

            {/* Step 1: Brew method */}
            {step === 0 && (
              <div>
                <h1 className="font-display text-[clamp(34px,6vw,64px)] uppercase leading-[0.96] tracking-[-0.03em]">
                  How do you brew?
                </h1>
                <p className={`mt-3 max-w-[540px] text-[16px] leading-[1.6] ${theme.subtext}`}>
                  Tell us what sits on your counter. We match roast profile and body to your brewer.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {BREW_OPTIONS.map(option => {
                    const selected = answers.brewMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        data-testid={`option-brew-${option.id}`}
                        onClick={() => handleSelectBrew(option.id)}
                        className={`p-5 text-left rounded-[3px] transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] min-h-[124px] flex flex-col justify-between ${
                          selected ? theme.activeCard : theme.idleCard
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-display text-[20px] uppercase leading-tight">
                            {option.label}
                          </span>
                          <span
                            className={`h-6 w-6 shrink-0 border flex items-center justify-center ${
                              selected ? 'border-black bg-black text-white' : 'border-black/30'
                            }`}
                          >
                            {selected && <Check size={14} />}
                          </span>
                        </div>
                        <p className="mt-3 text-[13px] opacity-80 leading-snug">{option.hint}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Whole bean or ground (+ conditional grind selector) */}
            {step === 1 && (
              <div>
                <h1 className="font-display text-[clamp(34px,6vw,64px)] uppercase leading-[0.96] tracking-[-0.03em]">
                  Whole bean or ground?
                </h1>
                <p className={`mt-3 max-w-[540px] text-[16px] leading-[1.6] ${theme.subtext}`}>
                  We roast whole beans to order — or dial in the grind fresh right before sealing.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      id: 'whole' as BeanForm,
                      label: 'Whole bean',
                      hint: 'Best if you have a grinder or a bean-to-cup machine.',
                    },
                    {
                      id: 'ground' as BeanForm,
                      label: 'Ground',
                      hint: 'Freshly ground at our Dubai roastery for your brewer.',
                    },
                  ].map(option => {
                    const selected = answers.beanForm === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        data-testid={`option-form-${option.id}`}
                        onClick={() => setAnswers(prev => ({ ...prev, beanForm: option.id }))}
                        className={`p-6 text-left rounded-[3px] transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] min-h-[144px] flex flex-col justify-between ${
                          selected ? theme.activeCard : theme.idleCard
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-display text-[26px] uppercase leading-none">
                            {option.label}
                          </span>
                          <span
                            className={`h-6 w-6 shrink-0 border flex items-center justify-center ${
                              selected ? 'border-white bg-black text-white' : 'border-black/30'
                            }`}
                          >
                            {selected && <Check size={14} />}
                          </span>
                        </div>
                        <p className="mt-4 text-[14px] opacity-85">{option.hint}</p>
                      </button>
                    );
                  })}
                </div>

                {answers.beanForm === 'ground' && (
                  <div className="mt-6 border-2 border-black bg-[#F4EBDB] p-5 text-black" data-testid="section-grind-picker">
                    <p className="font-stamp text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A8A6F] mb-3">
                      PICK YOUR GRIND SIZE
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {GROUND_OPTIONS.map(g => {
                        const active = answers.groundType === g.id;
                        return (
                          <button
                            key={g.id}
                            type="button"
                            aria-pressed={active}
                            data-testid={`option-grind-${g.id}`}
                            onClick={() => setAnswers(prev => ({ ...prev, groundType: g.id }))}
                            className={`p-4 text-left border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${
                              active
                                ? 'bg-black text-white border-black'
                                : 'bg-[#FBF5EA] text-black border-black/25 hover:border-black'
                            }`}
                          >
                            <div className="font-display text-[17px] uppercase">{g.label}</div>
                            <p className={`mt-1 text-[12.5px] ${active ? 'text-white/80' : 'text-[#45494B]'}`}>
                              {g.hint}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Flavour profile */}
            {step === 2 && (
              <div>
                <h1 className="font-display text-[clamp(34px,6vw,64px)] uppercase leading-[0.96] tracking-[-0.03em]">
                  Which flavours pull you in?
                </h1>
                <p className={`mt-3 max-w-[540px] text-[16px] leading-[1.6] ${theme.subtext}`}>
                  Pick the cup profile that makes you reach for a second sip.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {FLAVOUR_OPTIONS.map(option => {
                    const selected = answers.flavour === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        data-testid={`option-flavour-${option.id}`}
                        onClick={() => setAnswers(prev => ({ ...prev, flavour: option.id }))}
                        className={`p-6 text-left rounded-[3px] transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] min-h-[144px] flex flex-col justify-between ${
                          selected ? theme.activeCard : theme.idleCard
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <StampTag tone={selected ? 'ink' : 'muted'}>{option.tag}</StampTag>
                            <div className="mt-3 font-display text-[23px] uppercase leading-tight">
                              {option.label}
                            </div>
                          </div>
                          <span
                            className={`h-6 w-6 shrink-0 border flex items-center justify-center ${
                              selected ? 'border-black bg-black text-white' : 'border-black/30'
                            }`}
                          >
                            {selected && <Check size={14} />}
                          </span>
                        </div>
                        <p className="mt-3 text-[13.5px] opacity-85">{option.notes}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: How do you drink it? */}
            {step === 3 && (
              <div>
                <h1 className="font-display text-[clamp(34px,6vw,64px)] uppercase leading-[0.96] tracking-[-0.03em]">
                  How do you drink it?
                </h1>
                <p className={`mt-3 max-w-[540px] text-[16px] leading-[1.6] ${theme.subtext}`}>
                  Milk softens bright acidity and amplifies chocolate and caramel — black lets delicate florals shine.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DRINK_OPTIONS.map(option => {
                    const selected = answers.drinkStyle === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        data-testid={`option-drink-${option.id}`}
                        onClick={() => setAnswers(prev => ({ ...prev, drinkStyle: option.id }))}
                        className={`p-6 text-left rounded-[3px] transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] min-h-[156px] flex flex-col justify-between ${
                          selected ? theme.activeCard : theme.idleCard
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-display text-[28px] uppercase leading-none">
                            {option.label}
                          </span>
                          <span
                            className={`h-6 w-6 shrink-0 border flex items-center justify-center ${
                              selected ? 'border-black bg-black text-white' : 'border-white/40'
                            }`}
                          >
                            {selected && <Check size={14} />}
                          </span>
                        </div>
                        <p className="mt-4 text-[14px] opacity-85">{option.hint}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 5: Adventure level */}
            {step === 4 && (
              <div>
                <h1 className="font-display text-[clamp(34px,6vw,64px)] uppercase leading-[0.96] tracking-[-0.03em]">
                  How adventurous are you?
                </h1>
                <p className={`mt-3 max-w-[540px] text-[16px] leading-[1.6] ${theme.subtext}`}>
                  Choose where you want your daily bag to sit on the spectrum — from comforting classics to rare competition micro-lots.
                </p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ADVENTURE_OPTIONS.map(option => {
                    const selected = answers.adventure === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        data-testid={`option-adventure-${option.id}`}
                        onClick={() => setAnswers(prev => ({ ...prev, adventure: option.id }))}
                        className={`p-6 text-left rounded-[3px] transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] min-h-[172px] flex flex-col justify-between ${
                          selected ? theme.activeCard : theme.idleCard
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-stamp text-[11px] font-bold uppercase tracking-[0.08em]">
                              LEVEL {option.step}
                            </span>
                            <span
                              className={`h-6 w-6 shrink-0 border flex items-center justify-center ${
                                selected ? 'border-black bg-black text-white' : 'border-black/30'
                              }`}
                            >
                              {selected && <Check size={14} />}
                            </span>
                          </div>
                          <div className="mt-4 font-display text-[22px] uppercase leading-tight">
                            {option.label}
                          </div>
                        </div>
                        <p className="mt-4 text-[13.5px] opacity-85 leading-snug">{option.hint}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 6: Purchase intent */}
            {step === 5 && (
              <div>
                <h1 className="font-display text-[clamp(34px,6vw,64px)] uppercase leading-[0.96] tracking-[-0.03em]">
                  What are you here for?
                </h1>
                <p className={`mt-3 max-w-[540px] text-[16px] leading-[1.6] ${theme.subtext}`}>
                  We will tailor your checkout options and club recommendations to match.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {INTENT_OPTIONS.map(option => {
                    const Icon = option.icon;
                    const selected = answers.intent === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        data-testid={`option-intent-${option.id}`}
                        onClick={() => setAnswers(prev => ({ ...prev, intent: option.id }))}
                        className={`p-6 text-left rounded-[3px] transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] min-h-[168px] flex flex-col justify-between ${
                          selected ? theme.activeCard : theme.idleCard
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <Icon size={22} strokeWidth={1.75} />
                          <span
                            className={`h-6 w-6 shrink-0 border flex items-center justify-center ${
                              selected ? 'border-white bg-[#00B18F] text-black' : 'border-black/30'
                            }`}
                          >
                            {selected && <Check size={14} />}
                          </span>
                        </div>
                        <div className="mt-6">
                          <div className="font-display text-[21px] uppercase leading-tight">
                            {option.label}
                          </div>
                          <p className="mt-2 text-[13.5px] opacity-85 leading-snug">{option.hint}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Footer controls: Back & Next */}
            <div className={`mt-10 pt-6 border-t ${theme.border} flex items-center justify-between gap-4`}>
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 0}
                data-testid="button-quiz-back"
                className={`inline-flex min-h-[48px] items-center px-5 font-stamp text-[13px] uppercase tracking-[.05em] rounded-[3px] border-2 transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] ${
                  step === 0 ? 'opacity-35 cursor-not-allowed border-current' : theme.backBtn
                }`}
              >
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canProceed}
                data-testid="button-quiz-next"
                className={`inline-flex min-h-[48px] items-center px-7 font-stamp text-[13px] uppercase tracking-[.05em] rounded-[3px] border-2 transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                  canProceed ? 'bg-[#F3C13C] text-black border-black shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]' : 'bg-black/30 text-white/65 border-black/30 cursor-not-allowed'
                }`}
              >
                {step === TOTAL_STEPS - 1 ? 'See my 3 matches' : 'Next'}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className="flex-1" data-testid="quiz-results-screen">
          {/* Poster results header */}
          <section className="bg-[#3B2140] text-white border-b-2 border-black px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
            <div className="mx-auto max-w-[1280px] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <ArabicKicker ar="اختياراتك من سايفر" en="Your personal coffee lineup" onColorBlock />
                <h1 className="font-display text-[clamp(36px,6vw,64px)] uppercase leading-[0.96] tracking-[-0.03em]">
                  Three coffees matched to your cup.
                </h1>
                <div className="mt-5 flex flex-wrap gap-2">
                  <StampTag tone="green">{answers.brewMethod?.replace('-', ' ') ?? 'Any brew'}</StampTag>
                  <StampTag tone="gold">
                    {answers.beanForm === 'ground' ? `${grindLabel} grind` : grindLabel}
                  </StampTag>
                  <StampTag tone="ink">{answers.flavour ?? 'Balanced'}</StampTag>
                  <StampTag tone="dark">{answers.drinkStyle === 'milk' ? 'With milk' : 'Black'}</StampTag>
                  {refinementCount > 0 && (
                    <StampTag tone="purple">Refined ×{refinementCount}</StampTag>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleRetake}
                data-testid="button-quiz-retake"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/60 px-5 text-[13px] font-bold text-white hover:bg-white/10 transition-colors self-start lg:self-end"
              >
                <RefreshCw size={15} /> Retake quiz
              </button>
            </div>
          </section>

          {/* Three differentiated recommendation cards */}
          <section className="bg-[#F4EBDB] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
            <div className="mx-auto max-w-[1280px]">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {recommendations.map(rec => (
                  <QuizResultCard
                    key={`${rec.tier}-${rec.coffee.id}`}
                    recommendation={rec}
                    grindLabel={grindLabel}
                    defaultSubscribe={answers.intent === 'subscription'}
                    rating={ratings[rec.coffee.id] ?? null}
                    onRate={val => handleRateCard(rec.coffee.id, val)}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>

              {/* Feedback & refine bar */}
              <div
                className="mt-10 border-2 border-black bg-[#FBF5EA] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5"
                data-testid="section-quiz-refine"
              >
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 shrink-0 bg-[#9A5FC0] text-white border border-black flex items-center justify-center">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h2 className="font-display text-[20px] uppercase text-black leading-tight">
                      Not quite right? Rate these and we&apos;ll refine
                    </h2>
                    <p className="mt-1 text-[14px] text-[#45494B]">
                      {downvotedVisibleIds.length > 0
                        ? `You flagged ${downvotedVisibleIds.length} match${downvotedVisibleIds.length > 1 ? 'es' : ''} — click Refine to swap in fresh picks from our roastery.`
                        : 'Tap thumbs up or thumbs down on any card above, then refine your trio instantly.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleRefineMatches}
                    data-testid="button-quiz-refine"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-black text-white px-5 text-[13px] font-bold hover:bg-[#3B2140] transition-colors"
                  >
                    <RefreshCw size={15} /> Refine my matches
                  </button>
                  {excludedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setExcludedIds([]);
                        setRatings({});
                        setRefinementCount(0);
                      }}
                      className="inline-flex min-h-[46px] items-center justify-center border border-black px-4 text-[13px] font-bold text-black hover:bg-black/5 transition-colors"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Subscription intent -> Cypher Club CTA with preselected coffee */}
              {answers.intent === 'subscription' && (
                <div
                  className="mt-8 border-2 border-black bg-[#00B18F] text-black p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  data-testid="banner-cypher-club-cta"
                >
                  <div>
                    <StampTag tone="ink">THE CYPHER CLUB · MACHINE + YOUR MATCHED BEANS</StampTag>
                    <h2 className="mt-3 font-display text-[28px] sm:text-[36px] uppercase leading-[1.02]">
                      Start The Cypher Club with {bestMatch.coffee.name}.
                    </h2>
                    <p className="mt-2 max-w-[640px] text-[15px] leading-[1.6] text-black/85">
                      Pair your matched coffee with a Cypher espresso machine delivered monthly — and after 12 monthly payments, the machine is yours to keep.
                    </p>
                  </div>
                  <StampButton
                    href={`/subscription?coffee=${encodeURIComponent(bestMatch.coffee.id)}`}
                    data-testid="link-join-club-preselected"
                    tone="ink"
                    size="lg"
                    className="min-h-[52px] shrink-0 whitespace-nowrap"
                  >
                    Join The Cypher Club
                  </StampButton>
                </div>
              )}

              {/* Gift intent helper note */}
              {answers.intent === 'gift' && (
                <div className="mt-8 border-2 border-black bg-[#F3C13C] text-black p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Flame size={20} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-display text-[18px] uppercase">Roasted fresh for gifting</p>
                      <p className="text-[14px] text-black/85">
                        Every bag is roasted in small batches in Dubai and sealed with full origin &amp; tasting notes — ready to gift straight out of the box.
                      </p>
                    </div>
                  </div>
                  <Coffee size={22} className="hidden sm:block shrink-0" />
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      <SiteFooter />
    </main>
  );
}
