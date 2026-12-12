import { COFFEE_PRODUCTS, CoffeeProduct, GrindOption } from '@/lib/catalog';

export type BrewMethod = 'espresso' | 'filter' | 'french-press' | 'capsule' | 'not-sure';
export type BeanForm = 'whole' | 'ground';
export type GroundType = 'espresso' | 'filter' | 'french-press';
export type FlavourProfile = 'chocolatey' | 'fruity' | 'balanced' | 'bold';
export type DrinkStyle = 'black' | 'milk';
export type AdventureLevel = 'classic' | 'open' | 'experimental';
export type PurchaseIntent = 'one-time' | 'subscription' | 'gift';

export interface QuizAnswers {
  brewMethod: BrewMethod | null;
  beanForm: BeanForm | null;
  groundType: GroundType;
  flavour: FlavourProfile | null;
  drinkStyle: DrinkStyle | null;
  adventure: AdventureLevel | null;
  intent: PurchaseIntent | null;
}

export interface QuizCoffee extends CoffeeProduct {
  packLabel: string;
  adventureTier: 'classic' | 'open' | 'experimental';
  flavourTags: FlavourProfile[];
  brewStrengths: BrewMethod[];
  milkFriendly: boolean;
  isRareLot?: boolean;
}

export type RecommendationTier = 'best-match' | 'more-adventurous' | 'best-value';

export interface QuizRecommendation {
  tier: RecommendationTier;
  badgeLabel: string;
  badgeTone: 'green' | 'purple' | 'gold';
  coffee: QuizCoffee;
  whyThisMatch: string;
}

const EXTRA_CYPHER_COFFEES: QuizCoffee[] = [
  {
    id: 'coffee-ahed',
    sku: 'CYP-AHD-250',
    name: 'Ahed',
    img: 'https://www.bycypher.com/cdn/shop/files/AHED_4abe4291-de2b-4d0c-9bdc-675c5f5afdac.png?v=1777296962&width=720',
    origin: 'Single Origin · Ethiopia',
    process: 'Washed · Light',
    notes: ['Jasmine', 'Nectarine', 'Caramel'],
    basePrice250g: 75,
    rating: 4.9,
    reviewCount: 68,
    badge: 'SPECIALTY',
    badgeTone: 'green',
    tags: ['single', 'light', 'specialty'],
    description: 'Delicate Yirgacheffe washed lot with jasmine florals, soft nectarine, and clean caramel sweetness.',
    packLabel: '250g',
    adventureTier: 'open',
    flavourTags: ['fruity', 'balanced'],
    brewStrengths: ['filter', 'not-sure', 'french-press'],
    milkFriendly: false,
    isRareLot: true,
  },
  {
    id: 'coffee-juicy-lucy',
    sku: 'CYP-JLC-250',
    name: 'Juicy Lucy',
    img: 'https://www.bycypher.com/cdn/shop/files/JUICYLUCY_1080x.png?v=1768564067',
    origin: 'Single Origin · Colombia',
    process: 'Peach Infused · Light',
    notes: ['Peach', 'Vanilla', 'Cherry'],
    basePrice250g: 80,
    rating: 4.9,
    reviewCount: 91,
    badge: 'EXPERIMENTAL',
    badgeTone: 'new',
    tags: ['single', 'light', 'specialty'],
    description: 'Vibrant Huila infused lot bursting with lush peach aromatics, smooth vanilla sweetness, and cherry.',
    packLabel: '250g',
    adventureTier: 'experimental',
    flavourTags: ['fruity', 'balanced'],
    brewStrengths: ['filter', 'not-sure', 'french-press'],
    milkFriendly: false,
    isRareLot: true,
  },
  {
    id: 'coffee-marzino',
    sku: 'CYP-MRZ-250',
    name: 'Marzino',
    img: 'https://www.bycypher.com/cdn/shop/files/MARZINO-BRONZE_63065c88-9328-4ae6-b923-48d1fbeae8bd_1080x.png?v=1790852322',
    origin: 'Single Origin · Bolivia',
    process: 'Coco Natural · Medium',
    notes: ['Marzipan', 'Red Grapes', 'Dark Chocolate'],
    basePrice250g: 80,
    rating: 4.9,
    reviewCount: 54,
    badge: 'MICRO-LOT',
    badgeTone: 'dark',
    tags: ['single', 'medium', 'specialty'],
    description: 'Full-bodied Bolivian coco natural with marzipan, red grapes, and layered dark chocolate richness.',
    packLabel: '250g',
    adventureTier: 'experimental',
    flavourTags: ['chocolatey', 'bold', 'fruity'],
    brewStrengths: ['espresso', 'french-press', 'filter', 'not-sure'],
    milkFriendly: true,
    isRareLot: true,
  },
  {
    id: 'coffee-geisha-suprema',
    sku: 'CYP-GSH-200',
    name: 'Geisha Suprema',
    img: 'https://www.bycypher.com/cdn/shop/files/MENAGOLD2026-GEISHASUPREMA-1_grande.png?v=1792133604',
    origin: 'Single Origin · Bolivia',
    process: 'Coco Natural · Light',
    notes: ['Jasmine', 'Lemon', 'Toffee'],
    basePrice250g: 200,
    rating: 5.0,
    reviewCount: 37,
    badge: 'AWARD WINNER',
    badgeTone: 'gold',
    tags: ['single', 'light', 'specialty'],
    description: 'Global Coffee Awards MENA Gold Geisha with expressive jasmine florals, creamy lemon, and toffee.',
    packLabel: '200g',
    adventureTier: 'experimental',
    flavourTags: ['fruity', 'balanced'],
    brewStrengths: ['filter', 'not-sure'],
    milkFriendly: false,
    isRareLot: true,
  },
];

const BASE_META: Record<
  string,
  Pick<QuizCoffee, 'packLabel' | 'adventureTier' | 'flavourTags' | 'brewStrengths' | 'milkFriendly' | 'isRareLot'>
> = {
  'coffee-chanzo': {
    packLabel: '250g',
    adventureTier: 'open',
    flavourTags: ['fruity', 'balanced'],
    brewStrengths: ['filter', 'french-press', 'not-sure'],
    milkFriendly: false,
  },
  'coffee-guji': {
    packLabel: '250g',
    adventureTier: 'open',
    flavourTags: ['fruity', 'balanced'],
    brewStrengths: ['filter', 'espresso', 'french-press', 'not-sure'],
    milkFriendly: false,
  },
  'coffee-mesele': {
    packLabel: '250g',
    adventureTier: 'experimental',
    flavourTags: ['fruity'],
    brewStrengths: ['filter', 'not-sure', 'espresso'],
    milkFriendly: false,
    isRareLot: true,
  },
  'coffee-il-fenomeno': {
    packLabel: '250g',
    adventureTier: 'classic',
    flavourTags: ['chocolatey', 'balanced'],
    brewStrengths: ['espresso', 'french-press', 'capsule', 'not-sure'],
    milkFriendly: true,
  },
  'coffee-magnifico': {
    packLabel: '250g',
    adventureTier: 'classic',
    flavourTags: ['chocolatey', 'bold'],
    brewStrengths: ['espresso', 'french-press', 'capsule', 'not-sure'],
    milkFriendly: true,
  },
  'coffee-kief': {
    packLabel: '250g',
    adventureTier: 'open',
    flavourTags: ['fruity', 'balanced'],
    brewStrengths: ['filter', 'french-press', 'not-sure'],
    milkFriendly: false,
    isRareLot: true,
  },
  'coffee-3broz': {
    packLabel: '250g',
    adventureTier: 'classic',
    flavourTags: ['bold', 'chocolatey'],
    brewStrengths: ['espresso', 'capsule', 'french-press', 'not-sure'],
    milkFriendly: true,
  },
  'coffee-nur-blend': {
    packLabel: '250g',
    adventureTier: 'classic',
    flavourTags: ['balanced', 'chocolatey'],
    brewStrengths: ['espresso', 'filter', 'french-press', 'capsule', 'not-sure'],
    milkFriendly: true,
  },
};

export const QUIZ_COFFEES: QuizCoffee[] = [
  ...COFFEE_PRODUCTS.map(product => ({
    ...product,
    ...(BASE_META[product.id] ?? {
      packLabel: '250g',
      adventureTier: 'open' as const,
      flavourTags: ['balanced' as const],
      brewStrengths: ['espresso' as const, 'filter' as const, 'not-sure' as const],
      milkFriendly: true,
    }),
  })),
  ...EXTRA_CYPHER_COFFEES,
];

export function resolveGrindLabel(answers: QuizAnswers): GrindOption {
  if (answers.beanForm !== 'ground') return 'Whole Bean';
  switch (answers.groundType) {
    case 'espresso':
      return 'Espresso';
    case 'french-press':
      return 'French Press';
    case 'filter':
    default:
      return 'Pour Over / V60';
  }
}

export function defaultGroundForBrew(brew: BrewMethod | null): GroundType {
  if (brew === 'espresso' || brew === 'capsule') return 'espresso';
  if (brew === 'french-press') return 'french-press';
  return 'filter';
}

function scoreCoffeeForBestMatch(coffee: QuizCoffee, answers: QuizAnswers): number {
  let score = 0;

  if (answers.flavour) {
    if (coffee.flavourTags[0] === answers.flavour) score += 42;
    else if (coffee.flavourTags.includes(answers.flavour)) score += 26;
  }

  if (answers.brewMethod) {
    if (coffee.brewStrengths.includes(answers.brewMethod)) score += 20;
    if (answers.brewMethod === 'espresso' && coffee.milkFriendly) score += 8;
    if (answers.brewMethod === 'filter' && coffee.tags.includes('light')) score += 10;
    if (answers.brewMethod === 'capsule' && coffee.id === 'coffee-3broz') score += 12;
  }

  if (answers.drinkStyle === 'milk') {
    score += coffee.milkFriendly ? 24 : -14;
  } else if (answers.drinkStyle === 'black') {
    score += coffee.tags.includes('single') ? 10 : 4;
    if (!coffee.milkFriendly && answers.flavour === 'fruity') score += 10;
  }

  if (answers.adventure) {
    if (coffee.adventureTier === answers.adventure) score += 22;
    else if (answers.adventure === 'open' && coffee.adventureTier !== 'classic') score += 8;
    else if (answers.adventure === 'classic' && coffee.adventureTier === 'experimental') score -= 18;
    else if (answers.adventure === 'experimental' && coffee.isRareLot) score += 14;
  }

  if (answers.intent === 'gift' && (coffee.isRareLot || coffee.badge === 'BEST SELLER' || coffee.badge === 'NEW RELEASE')) {
    score += 6;
  }

  return score;
}

function scoreCoffeeForAdventurous(coffee: QuizCoffee, answers: QuizAnswers): number {
  let score = 0;
  if (coffee.isRareLot) score += 35;
  if (coffee.adventureTier === 'experimental') score += 32;
  else if (coffee.adventureTier === 'open') score += 16;

  if (answers.flavour && coffee.flavourTags.includes(answers.flavour)) score += 18;
  if (answers.drinkStyle === 'milk' && coffee.milkFriendly) score += 14;
  if (answers.brewMethod === 'filter' && coffee.tags.includes('light')) score += 10;
  if (answers.flavour === 'fruity' && (coffee.id === 'coffee-geisha-suprema' || coffee.id === 'coffee-juicy-lucy' || coffee.id === 'coffee-mesele')) {
    score += 14;
  }
  if ((answers.flavour === 'chocolatey' || answers.flavour === 'bold') && coffee.id === 'coffee-marzino') {
    score += 18;
  }

  return score;
}

function scoreCoffeeForBestValue(coffee: QuizCoffee, answers: QuizAnswers): number {
  // Strongly favour lower everyday price while staying relevant to their taste
  const priceScore = Math.max(0, 100 - coffee.basePrice250g) * 1.4;
  let relevance = 0;
  if (answers.flavour && coffee.flavourTags.includes(answers.flavour)) relevance += 20;
  if (answers.drinkStyle === 'milk' && coffee.milkFriendly) relevance += 16;
  if (answers.drinkStyle === 'black' && coffee.tags.includes('single')) relevance += 8;
  if (answers.brewMethod && coffee.brewStrengths.includes(answers.brewMethod)) relevance += 10;
  return priceScore + relevance;
}

function formatBrewPhrase(brew: BrewMethod | null): string {
  switch (brew) {
    case 'espresso':
      return 'espresso';
    case 'filter':
      return 'pour-over and filter';
    case 'french-press':
      return 'French press';
    case 'capsule':
      return 'quick espresso-style brewing';
    default:
      return 'versatile home brewing';
  }
}

function buildWhyLine(
  tier: RecommendationTier,
  coffee: QuizCoffee,
  answers: QuizAnswers
): string {
  const brewPhrase = formatBrewPhrase(answers.brewMethod);
  const drinkPhrase = answers.drinkStyle === 'milk' ? 'with milk' : 'black';
  const noteList = coffee.notes.slice(0, 2).join(' and ').toLowerCase();

  if (tier === 'best-match') {
    if (answers.flavour === 'fruity') {
      return `Built for ${brewPhrase} ${drinkPhrase} — bright ${noteList} notes match your fruity, floral pull.`;
    }
    if (answers.flavour === 'chocolatey') {
      return `Ideal for ${brewPhrase} ${drinkPhrase} — rich ${noteList} sweetness delivers the classic comfort you asked for.`;
    }
    if (answers.flavour === 'bold') {
      return `Full-bodied for ${brewPhrase} ${drinkPhrase} — deep ${noteList} richness stands out in every cup.`;
    }
    return `A smooth match for ${brewPhrase} ${drinkPhrase}, balancing ${noteList} sweetness with clean clarity.`;
  }

  if (tier === 'more-adventurous') {
    return `A rarer ${coffee.process.split('·')[0].trim().toLowerCase()} micro-lot with ${noteList} character when you want to step beyond your usual cup.`;
  }

  return `Everyday specialty value at Dhs. ${coffee.basePrice250g} — dependable ${noteList} notes suited to ${brewPhrase} ${drinkPhrase}.`;
}

export function computeQuizRecommendations(
  answers: QuizAnswers,
  excludedIds: string[] = []
): QuizRecommendation[] {
  const available = QUIZ_COFFEES.filter(c => !excludedIds.includes(c.id));
  const pool = available.length >= 3 ? available : QUIZ_COFFEES;

  const bestMatch = [...pool].sort(
    (a, b) => scoreCoffeeForBestMatch(b, answers) - scoreCoffeeForBestMatch(a, answers)
  )[0];

  const remainingAfterBest = pool.filter(c => c.id !== bestMatch.id);
  const moreAdventurous = [...remainingAfterBest].sort(
    (a, b) => scoreCoffeeForAdventurous(b, answers) - scoreCoffeeForAdventurous(a, answers)
  )[0];

  const remainingAfterTwo = remainingAfterBest.filter(c => c.id !== moreAdventurous.id);
  const bestValue = [...remainingAfterTwo].sort(
    (a, b) => scoreCoffeeForBestValue(b, answers) - scoreCoffeeForBestValue(a, answers)
  )[0];

  return [
    {
      tier: 'best-match',
      badgeLabel: 'BEST MATCH',
      badgeTone: 'green',
      coffee: bestMatch,
      whyThisMatch: buildWhyLine('best-match', bestMatch, answers),
    },
    {
      tier: 'more-adventurous',
      badgeLabel: 'MORE ADVENTUROUS',
      badgeTone: 'purple',
      coffee: moreAdventurous,
      whyThisMatch: buildWhyLine('more-adventurous', moreAdventurous, answers),
    },
    {
      tier: 'best-value',
      badgeLabel: 'BEST VALUE',
      badgeTone: 'gold',
      coffee: bestValue,
      whyThisMatch: buildWhyLine('best-value', bestValue, answers),
    },
  ];
}
