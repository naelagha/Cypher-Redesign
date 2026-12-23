import { useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ChevronDown } from 'lucide-react';
import { CyCheck, CyCup, CyBox, CyLoop, CyShield, CyWrench, CySprout } from '@/components/icons/cypher';
import { StampButton } from '@/components/StampButton';
import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import ROICalculatorSection from '@/components/sections/ROICalculatorSection';
import { ArabicKicker, StampTag } from '@/components/RoasterStamp';
import { BotanicalCoffeeBranch, CoffeeCherrySprig, ScallopEdge, SparkleMark } from '@/components/PrintAccents';
import { QUIZ_COFFEES } from '@/lib/coffeeQuiz';

import { SUB_PRICES, buildSubscriptionCheckoutUrl } from '@/lib/subscriptions';
import { track } from '@/lib/analytics';

const MACHINES = [
  {
    id: 'JL05',
    name: 'The Daily',
    descriptor: 'An approachable espresso machine for the everyday cup.',
    retail: 'Dhs. 2,899.00',
    image: 'https://www.bycypher.com/cdn/shop/files/JL05BWITHCYPHERLOGOANDCANNISTER.png?v=1775478687&width=720',
    prices: SUB_PRICES.JL05,
  },
  {
    id: 'JL10',
    name: 'The Barista',
    descriptor: 'A pro-grade machine for more control and precision.',
    retail: 'Dhs. 4,999.00',
    image: 'https://www.bycypher.com/cdn/shop/files/JL10WITHCYPHERLOGOANDCANNISTERV2.png?v=1775214385&width=720',
    prices: SUB_PRICES.JL10,
  },
] as const;

const QUANTITIES = [
  { grams: 1000, label: '1kg', cups: 'EVERYDAY', use: 'For your daily ritual' },
  { grams: 2000, label: '2kg', cups: 'HOUSEHOLD', use: 'For cups shared at home', popular: true },
  { grams: 3000, label: '3kg', cups: 'HEAVY POUR', use: 'For a busy, coffee-loving home' },
] as const;

const FAQ = [
  {
    q: 'Do I own the machine?',
    a: 'Yes. After 12 monthly payments, the machine is yours to keep. There is no balloon payment at the end.',
  },
  {
    q: 'What if I cancel early?',
    a: 'You can cancel anytime. Before month 12, return the machine or pay the remaining balance. The choice is yours.',
  },
  {
    q: 'Can I change my beans or pause?',
    a: 'Yes. Change your coffee, pause, skip, or swap anytime from your account.',
  },
  {
    q: 'What happens after 12 months?',
    a: 'The machine is yours. Continue with a lower-priced beans-only plan or upgrade your setup.',
  },
];

const CLUB_PERKS = [
  { icon: CyWrench, title: 'Servicing, sorted', desc: 'Free machine servicing and descaling support while you are a member.' },
  { icon: CyCup, title: 'Your barista, on call', desc: 'A 1:1 onboarding call helps you get the best from your new setup.' },
  { icon: CyBox, title: 'First in line', desc: 'Get priority access to limited and rare coffee lots.' },
  { icon: CyShield, title: 'A class on us', desc: 'Start with a complimentary Cypher Academy intro class.' },
  { icon: CyLoop, title: 'Roasted for you', desc: 'Freshness guarantee: your coffee is roasted to order.' },
  { icon: CyCheck, title: 'Flexible by design', desc: 'Pause, skip, or swap your coffee whenever life changes.' },
  { icon: CySprout, title: 'Room to grow', desc: 'Move up to another machine or coffee volume as your ritual grows.' },
];

function money(value: number) {
  return `Dhs. ${value.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function RotatingClubStamp() {
  return (
    <div className="absolute right-4 top-4 flex h-[94px] w-[94px] items-center justify-center rounded-full border-2 border-black bg-[#FBF5EA] sm:right-6 sm:top-6 sm:h-[112px] sm:w-[112px]">
      <svg viewBox="0 0 120 120" className="h-[86px] w-[86px] animate-stamp-spin sm:h-[104px] sm:w-[104px]" aria-hidden="true">
        <defs>
          <path id="cypherClubStampPath" d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0" />
        </defs>
        <text fill="#000000" fontSize="8" fontWeight="700" fontFamily="'IBM Plex Mono', monospace" letterSpacing="1.4">
          <textPath href="#cypherClubStampPath">CYPHER CLUB · YOUR MACHINE · AFTER 12 MONTHS · </textPath>
        </text>
      </svg>
      <span className="absolute font-display text-[12px] uppercase">CC</span>
    </div>
  );
}

function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);
  const answerId = `subscription-faq-answer-${index}`;

  return (
    <article className="border-t border-black/20">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={answerId}
        data-testid={`button-faq-${index}`}
        onClick={() => setOpen(current => !current)}
        className="flex w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F]"
      >
        <span className="font-display text-[17px] uppercase leading-snug sm:text-[19px]">{question}</span>
        <ChevronDown
          aria-hidden="true"
          size={19}
          className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div id={answerId} className="max-w-[640px] pb-5 pr-10 text-[15px] leading-[1.7] text-[#45494B]">
          {answer}
        </div>
      )}
    </article>
  );
}

export default function SubscriptionPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = 'The Cypher Club — Coffee & Espresso Machine Subscription | Cypher Urban Roastery';
    return () => { document.title = prev; };
  }, []);
  const [machineId, setMachineId] = useState<'JL05' | 'JL10'>('JL05');
  const [coffeeGrams, setCoffeeGrams] = useState<(typeof QUANTITIES)[number]['grams']>(1000);
  const selectedMachine = MACHINES.find(machine => machine.id === machineId)!;
  const selectedPrice = selectedMachine.prices[coffeeGrams];
  const selectedQuantity = QUANTITIES.find(tier => tier.grams === coffeeGrams)!;

  const matchedCoffee = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const coffeeParam = new URLSearchParams(window.location.search).get('coffee');
    if (!coffeeParam) return null;
    return QUIZ_COFFEES.find(c => c.id === coffeeParam) ?? null;
  }, []);

  return (
    <main className="cypher-subscription min-h-[100dvh] bg-[#F4EBDB] text-black">
      <AnnouncementBar />
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-black/20 bg-[#3B2140] px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-[76px]">
        {/* Faint Cypher harvest print behind the cobalt */}
        <img
          src="https://www.bycypher.com/cdn/shop/files/SINGLE_ORIGINS_1.jpg?width=1900"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.14] mix-blend-luminosity"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(59,33,64,0.84) 0%, rgba(59,33,64,0.74) 50%, rgba(59,33,64,0.9) 100%)' }}
        />
        {/* Engraved coffee-branch watermark, like an inked bag-label corner */}
        <BotanicalCoffeeBranch variant="branch" className="pointer-events-none absolute -bottom-10 -left-8 h-52 w-52 -rotate-[18deg] text-black/[0.10]" />
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-11 lg:grid-cols-[1.08fr_.92fr] lg:gap-14">
          <div className="max-w-[700px]">
            <ArabicKicker ar="نادي سايفر" en="The Cypher Club" onColorBlock />
            <StampTag tone="gold">YOUR COFFEE CLUB / 12-MONTH OWNERSHIP</StampTag>
            <h1 className="mt-5 font-display text-[clamp(42px,7vw,82px)] uppercase leading-[.94] tracking-[-.045em]">
              Your machine.<br />Your coffee.<br />Yours in 12 months.
            </h1>
            <p className="mt-6 max-w-[600px] text-[17px] leading-[1.65] text-white/90 sm:text-[19px]">
              A premium espresso machine plus freshly roasted specialty beans matched to your taste, delivered monthly — for less than your daily café habit.
            </p>
            <div className="mt-7 flex flex-col gap-3 text-[14px] sm:flex-row sm:items-center sm:gap-6">
              <span className="inline-flex items-center gap-2 font-semibold">
                <CyCheck size={16} className="text-[#00B18F]" /> 12 monthly payments, then the machine is yours
              </span>
              <span className="font-stamp text-[11px] text-white/75">CANCEL ANYTIME · SEE TERMS</span>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <StampButton href="#choose-plan" data-testid="link-hero-choose-plan" tone="green" className="min-h-[50px]">
                Build my plan
              </StampButton>
              <a
                href="#how-it-works"
                data-testid="link-how-it-works"
                className="inline-flex min-h-[50px] items-center justify-center px-6 font-stamp text-[13px] uppercase tracking-[.05em] rounded-[3px] border-2 border-white bg-transparent text-white transition-transform duration-100 hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                How it works
              </a>
            </div>
            <div className="mt-11 grid max-w-[550px] grid-cols-3 border-t border-white/25 pt-5">
              <div className="pr-3">
                <div className="font-display text-[25px] leading-none sm:text-[31px]">12</div>
                <div className="mt-2 text-[12px] text-white/75">monthly payments</div>
              </div>
              <div className="border-l border-white/25 px-4">
                <div className="font-display text-[25px] leading-none sm:text-[31px]">0</div>
                <div className="mt-2 text-[12px] text-white/75">balloon payment</div>
              </div>
              <div className="border-l border-white/25 pl-4">
                <div className="font-display text-[25px] leading-none sm:text-[31px]">500g</div>
                <div className="mt-2 text-[12px] text-white/75">solo coffee option</div>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="relative min-h-[340px] overflow-hidden border border-black/20 bg-[#F4EBDB] text-black sm:min-h-[445px]">
              <div className="absolute inset-x-0 top-0 flex justify-between border-b border-black/20 px-5 py-3.5">
                  <span className="font-stamp text-[10px] font-semibold uppercase tracking-[.08em]">THE CYPHER CLUB / 01</span>
                  <span className="font-stamp text-[10px]">12 PAYMENTS · YOURS TO KEEP</span>
              </div>
              <div className="absolute inset-x-0 top-[49px] bottom-[84px] flex items-center justify-center overflow-hidden bg-[#00B18F] px-6 py-4">
                <div aria-hidden="true" className="absolute -left-16 right-[-64px] top-1/2 h-[96px] -translate-y-1/2 rotate-[-12deg] border-y-2 border-black/15 bg-[#F3C13C]" />
                <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full text-black/[0.16]">
                  <g fill="none" stroke="currentColor">
                    {Array.from({ length: 25 }).map((_, i) => {
                      const a = Math.PI * (i / 24);
                      return <line key={i} x1="200" y1="170" x2={200 - Math.cos(a) * 320} y2={170 - Math.sin(a) * 320} strokeWidth="0.7" />;
                    })}
                    <circle cx="200" cy="170" r="120" strokeWidth="1.1" strokeDasharray="1.5 4" />
                  </g>
                </svg>
                <img
                  src={selectedMachine.image}
                  alt={`${selectedMachine.name} espresso machine`}
                  className="relative z-10 h-[230px] w-[280px] object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.28)] sm:h-[290px] sm:w-[360px]"
                />
                <div className="absolute bottom-4 left-4 z-20 border border-black bg-[#FBF5EA] px-3 py-2">
                  <span className="font-stamp text-[10px] font-bold uppercase tracking-[.08em]">{selectedMachine.name}</span>
                </div>
                <RotatingClubStamp />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <span className="font-stamp text-[10px] uppercase text-[#45494B]">Your selected plan</span>
                  <div className="font-display text-[25px] leading-tight sm:text-[30px]">{money(selectedPrice)} / mo</div>
                </div>
                <a href="#choose-plan" aria-label="Choose a subscription plan" className="flex h-11 shrink-0 items-center justify-center rounded-[3px] border-2 border-black bg-black px-4 font-stamp text-[11px] uppercase tracking-[0.05em] text-[#F4EBDB] shadow-[3px_3px_0_rgba(0,0,0,0.9)] transition-transform duration-100 hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                  Choose plan
                </a>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between font-stamp text-[9px] uppercase tracking-[.07em] text-white/80">
              <span>12 payments · yours to keep</span><span>Beans roasted in Dubai</span>
            </div>
          </div>
        </div>
        <ScallopEdge fill="#F4EBDB" position="bottom" />
      </section>

      <section id="how-it-works" className="border-b border-black/15 bg-[#F4EBDB] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-8 md:grid-cols-[.75fr_1.25fr] md:items-end">
            <div>
              <ArabicKicker ar="قهوة مختصة" en="Four simple steps" />
              <div className="flex items-start gap-2.5">
                <h2 className="max-w-[480px] font-display text-[38px] uppercase leading-[1.02] sm:text-[50px]">How The Cypher Club works.</h2>
                <SparkleMark size={16} className="text-black mt-2 hidden sm:inline-block" />
                <CoffeeCherrySprig size={46} className="mt-1 hidden sm:inline-block" />
              </div>
            </div>
            <p className="max-w-[530px] text-[16px] leading-[1.7] text-[#45494B] md:justify-self-end">
              Your setup, your coffee, your schedule. And after a year, the machine is yours.
            </p>
          </div>
          <div className="mt-10 grid gap-px border border-black/20 bg-black/20 sm:grid-cols-2">
            <article className="min-h-[210px] bg-[#FBF5EA] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-stamp text-[11px] font-bold text-[#0A8A6F]">01 / PICK YOUR MACHINE</span>
                <CyCup size={19} />
              </div>
              <h3 className="mt-8 font-display text-[21px] uppercase">Choose your espresso machine.</h3>
              <p className="mt-2 max-w-[390px] text-[14px] leading-[1.65] text-[#45494B]">Pick your Cypher-spec machine: The Daily or The Barista.</p>
            </article>
            <article className="min-h-[210px] bg-[#FBF5EA] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-stamp text-[11px] font-bold text-[#0A8A6F]">02 / WE MATCH YOUR BEANS</span>
                <CyBox size={19} />
              </div>
              <h3 className="mt-8 font-display text-[21px] uppercase">Find the coffees you love.</h3>
              <p className="mt-2 max-w-[390px] text-[14px] leading-[1.65] text-[#45494B]">
                Take the <Link href="/quiz" className="font-semibold text-[#0A8A6F] underline underline-offset-4" data-testid="link-coffee-quiz">Coffee Quiz</Link>. We rotate fresh origins around your palate.
              </p>
            </article>
            <article className="min-h-[210px] bg-[#FBF5EA] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-stamp text-[11px] font-bold text-[#0A8A6F]">03 / ROASTED FRESH & SHIPPED</span>
                <CyLoop size={19} />
              </div>
              <h3 className="mt-8 font-display text-[21px] uppercase">Roasted to order. On your schedule.</h3>
              <p className="mt-2 max-w-[390px] text-[14px] leading-[1.65] text-[#45494B]">Your beans are roasted fresh and delivered when you need them.</p>
            </article>
            <article className="relative min-h-[260px] overflow-hidden bg-[#3B2140] p-6 text-white sm:p-8">
              <div className="absolute right-5 top-5 font-display text-[110px] leading-none text-white/10 sm:text-[140px]">12</div>
              <div className="relative">
                <span className="font-stamp text-[11px] font-bold text-[#F3C13C]">04 / THE CYPHER CLUB DIFFERENCE</span>
                <h3 className="mt-8 max-w-[400px] font-display text-[25px] uppercase leading-[1.05] sm:text-[30px]">After 12 monthly payments, it’s yours.</h3>
                <p className="mt-3 max-w-[390px] text-[14px] leading-[1.65] text-white/85">Keep the machine. No balloon payment. Just better coffee at home.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="choose-plan" className="scroll-mt-20 border-b border-black/15 bg-[#FBF5EA] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <ArabicKicker ar="اختر خطتك" en="Find your fit" />
              <h2 className="font-display text-[39px] uppercase leading-none sm:text-[52px]">Pick your machine. Pick your coffee.</h2>
              <p className="mt-4 max-w-[560px] text-[15px] leading-[1.65] text-[#45494B]">Two simple choices. Your monthly total updates as you build your club plan.</p>
            </div>
            <a href="#perks" className="inline-flex items-center font-stamp text-[12px] uppercase tracking-[.04em] underline decoration-2 decoration-black/40 underline-offset-4 hover:decoration-black">
              Explore club perks
            </a>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
            <div>
              <div className="mb-3 flex items-center justify-between border-b border-black/20 pb-3">
                <h3 className="font-stamp text-[11px] font-bold uppercase tracking-[.08em]">01 / Pick your machine</h3>
                <span className="font-stamp text-[10px] text-[#45494B]">YOURS AFTER 12 MONTHS</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {MACHINES.map(machine => {
                  const active = machineId === machine.id;
                  return (
                    <button
                      key={machine.id}
                      type="button"
                      aria-pressed={active}
                      data-testid={`button-select-machine-${machine.id.toLowerCase()}`}
                      onClick={() => setMachineId(machine.id)}
                      className={`rounded-[3px] p-[17px] text-left transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${active ? 'border-2 border-black bg-[#00B18F] translate-x-[2px] translate-y-[2px]' : 'border-2 border-black bg-[#F4EBDB] shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-stamp text-[10px] font-bold uppercase tracking-[.1em]">CYPHER ESPRESSO MACHINE</span>
                          <h4 className="mt-2 font-display text-[24px] uppercase leading-none">{machine.name}</h4>
                          <p className="mt-2 text-[13px]">{machine.descriptor}</p>
                        </div>
                        <span className={`flex h-6 w-6 items-center justify-center border ${active ? 'border-black bg-black text-white' : 'border-black/35'}`}>
                          {active && <CyCheck size={14} />}
                        </span>
                      </div>
                      <div className="mt-5 flex items-end justify-between border-t border-black/20 pt-3">
                        <span className="font-stamp text-[10px] uppercase">Machine value {machine.retail}</span>
                        <span className="text-[12px] font-bold underline underline-offset-4">Select</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mb-3 mt-9 flex items-center justify-between border-b border-black/20 pb-3">
                <h3 className="font-stamp text-[11px] font-bold uppercase tracking-[.08em]">02 / Pick your coffee</h3>
                <span className="font-stamp text-[10px] text-[#45494B]">ROASTED FRESH IN DUBAI</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {QUANTITIES.map(tier => {
                  const active = coffeeGrams === tier.grams;
                  const price = selectedMachine.prices[tier.grams];
                  return (
                    <button
                      key={tier.grams}
                      type="button"
                      aria-pressed={active}
                      data-testid={`button-select-tier-${tier.grams}g`}
                      onClick={() => setCoffeeGrams(tier.grams)}
                      className={`relative min-h-[160px] rounded-[3px] border-2 p-5 text-left transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${active ? 'border-black bg-[#00B18F] text-black translate-x-[2px] translate-y-[2px]' : 'border-black bg-[#F4EBDB] shadow-[3px_3px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'}`}
                    >
                      {tier.grams === 2000 && <span className="absolute right-0 top-0 border-b border-l border-black bg-[#F3C13C] px-2 py-1 font-stamp text-[9px] font-bold uppercase tracking-[.04em]">Club favourite</span>}
                      <span className="font-stamp text-[10px] uppercase tracking-[.08em]">{tier.cups}</span>
                      <div className="mt-3 flex items-baseline gap-1">
                        <span className="font-display text-[37px] leading-none">{tier.label}</span>
                        <span className="font-display text-[17px] uppercase">/ mo</span>
                      </div>
                      <p className="mt-2 text-[13px] text-black/75">{tier.use}</p>
                      <div className="mt-4 border-t border-black/20 pt-3 font-stamp text-[10px] uppercase">
                        {money(price)} <span className="normal-case">/ month</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="border border-black/25 bg-[#F4EBDB] lg:sticky lg:top-[92px]">
              <div className="flex items-center justify-between border-b border-black/20 bg-[#3B2140] px-5 py-4 text-white">
                <span className="font-stamp text-[10px] font-bold uppercase tracking-[.1em]">Your club setup</span>
                <span className="font-stamp text-[10px]">YOUR PLAN</span>
              </div>
              <div className="p-5">
                <span className="font-stamp text-[10px] uppercase text-[#45494B]">THE CYPHER CLUB · {selectedQuantity.label} MONTHLY</span>
                <h3 className="mt-2 font-display text-[28px] uppercase leading-[1.05]">{selectedMachine.name}<br />+ fresh coffee</h3>
                {matchedCoffee && (
                  <div className="mt-3 border border-black bg-[#00B18F] px-3 py-2 text-black" data-testid="banner-matched-coffee">
                    <span className="font-stamp text-[9.5px] font-bold uppercase tracking-[0.08em] block">
                      QUIZ MATCH PRESELECTED
                    </span>
                    <span className="text-[13px] font-bold">
                      {matchedCoffee.name} ({matchedCoffee.origin.replace(/^Single Origin\s*·\s*/i, '')})
                    </span>
                  </div>
                )}
                <div className="mt-5 flex items-end justify-between border-y border-black/20 py-4">
                  <span className="text-[13px] text-[#45494B]">Monthly total</span>
                  <span className="font-display text-[24px] leading-none">{money(selectedPrice)}</span>
                </div>
                <ul className="mt-5 space-y-3 text-[13px]">
                  {[
                    `${selectedMachine.name} espresso machine`,
                    `${selectedQuantity.label} freshly roasted coffee / month`,
                    'Machine included · yours after 12 months',
                    'Cancel anytime · see terms',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CyCheck size={15} className="mt-0.5 shrink-0 text-[#006854]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <StampButton
                  href={buildSubscriptionCheckoutUrl(machineId, coffeeGrams)}
                  external
                  onClick={() => track('subscribe_click', { machine: machineId, grams: coffeeGrams, value: selectedPrice })}
                  data-testid="link-subscribe-selected-plan"
                  tone="ink"
                  block
                  className="mt-6 min-h-[50px]"
                >
                  Continue with this plan
                </StampButton>
                <p className="mt-3 text-center text-[11px] leading-[1.5] text-[#45494B]">Machine included · Yours after 12 months · Cancel anytime (see terms).</p>
              </div>
            </aside>
          </div>
          <p className="mt-7 text-center font-stamp text-[10px] leading-[1.7] text-[#45494B]">
            Monthly price in AED, inclusive of VAT. If you cancel before payment 12, return the machine or settle the remaining balance. Full terms apply.
          </p>
        </div>
      </section>

      <div className="cypher-roi scroll-mt-16">
        <ROICalculatorSection
          monthlyPlanPrice={selectedPrice}
          planName={selectedMachine.name}
          showPlanSelector={false}
        />
      </div>

      <section id="perks" className="scroll-mt-20 border-y border-black/15 bg-[#FBF5EA] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <ArabicKicker ar="نادي سايفر" en="The membership" />
              <h2 className="max-w-[620px] font-display text-[38px] uppercase leading-[1.02] sm:text-[50px]">More than a machine and beans.</h2>
            </div>
            <p className="max-w-[410px] text-[15px] leading-[1.65] text-[#45494B]">A proper coffee club should make the whole ritual better. Here’s what comes with your membership.</p>
          </div>
          <div className="grid gap-px border border-black/20 bg-black/20 sm:grid-cols-2 lg:grid-cols-4">
            {CLUB_PERKS.map(({ icon: Icon, title, desc }, index) => (
              <article key={title} className={`min-h-[205px] bg-[#F4EBDB] p-5 sm:p-6 ${index === 6 ? 'lg:col-span-2' : ''}`}>
                <div className="flex items-center justify-between">
                  <StampTag tone={index === 3 ? 'gold' : index === 1 ? 'cobalt' : 'muted'}>
                    CLUB PERK / 0{index + 1}
                  </StampTag>
                  <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-8 font-display text-[18px] uppercase">{title}</h3>
                <p className="mt-2 max-w-[270px] text-[14px] leading-[1.6] text-[#45494B]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 bg-[#FBF5EA] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <ArabicKicker ar="أسئلة شائعة" en="The details" />
            <h2 className="font-display text-[38px] uppercase leading-[1.02] sm:text-[50px]">Good to know.</h2>
            <p className="mt-4 max-w-[340px] text-[15px] leading-[1.7] text-[#45494B]">Everything about your machine, coffee, and membership—plain and simple.</p>
            <div className="mt-7 flex items-start gap-3 border-l-2 border-[#0A8A6F] pl-4">
              <CyShield size={18} className="mt-0.5 shrink-0 text-[#0A8A6F]" />
              <p className="text-[13px] leading-[1.6] text-[#45494B]">No surprises: machine, coffee, and maintenance are in your monthly total.</p>
            </div>
          </div>
          <div className="border-b border-black/20">
            {FAQ.map((item, index) => <FaqItem key={item.q} question={item.q} answer={item.a} index={index} />)}
          </div>
        </div>
      </section>

      <section className="border-t border-black/20 bg-[#3B2140] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-9 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <ArabicKicker ar="نادي سايفر" en="A better coffee ritual starts here" onColorBlock />
            <h2 className="max-w-[760px] font-display text-[42px] uppercase leading-[.98] sm:text-[64px]">Join The Cypher Club.</h2>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.65] text-white/85">Choose your machine and coffee. We’ll roast it fresh, deliver it on your schedule, and help you make it yours.</p>
            <p className="mt-4 font-stamp text-[10px] uppercase tracking-[.07em] text-white/75">12 MONTHLY PAYMENTS · MACHINE YOURS · NO BALLOON PAYMENT</p>
          </div>
          <StampButton href="#choose-plan" data-testid="link-final-choose-plan" tone="green" size="lg" className="min-h-[52px] whitespace-nowrap">
            Join The Cypher Club
          </StampButton>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
