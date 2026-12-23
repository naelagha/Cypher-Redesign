import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import HeroSlider from '@/components/sections/HeroSlider';
import RoastStrip from '@/components/sections/RoastStrip';
import WaysToBrew from '@/components/sections/WaysToBrew';
import JourneyRouter from '@/components/sections/JourneyRouter';
import BestSellersSection from '@/components/sections/BestSellersSection';
import ProductsSection from '@/components/sections/ProductsSection';
import TeaMatchaSection from '@/components/sections/TeaMatchaSection';
import CapsulesMachinesSection from '@/components/sections/CapsulesMachinesSection';
import PantryGearSection from '@/components/sections/PantryGearSection';
import FlavourSection from '@/components/sections/FlavourSection';
import CollectionsSection from '@/components/sections/CollectionsSection';
import CypherCode from '@/components/sections/CypherCode';
import { CipherMarquee } from '@/components/sections/CipherMarquee';
import WorldDispatch from '@/components/sections/WorldDispatch';
import HonoursWall from '@/components/sections/HonoursWall';
import DropBoard from '@/components/sections/DropBoard';
import AdventCalendar from '@/components/sections/AdventCalendar';
import SourcingStory from '@/components/sections/SourcingStory';
import AcademySection from '@/components/sections/AcademySection';
import BrewGuidesSection from '@/components/sections/BrewGuidesSection';
import NabtihSection from '@/components/sections/NabtihSection';
import MerchSection from '@/components/sections/MerchSection';
import GiftsSection from '@/components/sections/GiftsSection';
import AboutSection from '@/components/sections/AboutSection';
import SubscriptionSection from '@/components/sections/SubscriptionSection';
import ROICalculatorSection from '@/components/sections/ROICalculatorSection';
import SiteFooter from '@/components/sections/SiteFooter';
import SeoStructuredData from '@/components/SeoStructuredData';
import { EngravedDivider } from '@/components/EngravedDivider';

/** Printed engraved rule on a cream band — a chapter break across the sheet. */
function SheetRule({ tone = 'ink' as const }: { tone?: 'ink' | 'green' | 'cobalt' | 'gold' | 'cherry' }) {
  return (
    <div className="bg-[#F4EBDB]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <EngravedDivider tone={tone} />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="cypher-print-home min-h-screen bg-white">
      <SeoStructuredData />
      <AnnouncementBar />
      <SiteHeader />

      {/* ── Entry: hook → reassure → product-first ──────────────────── */}
      <HeroSlider />
      <RoastStrip />
      <BestSellersSection />
      <WaysToBrew />
      <ProductsSection />

      {/* ── Orient the undecided (one merged wayfinding module) ──────── */}
      <JourneyRouter />

      {/* ── Drop culture: fresh releases, every week ─────────────────── */}
      <DropBoard />

      {/* ── The flagship offer: The Cypher Club ─────────────────────── */}
      <SheetRule tone="green" />
      <SubscriptionSection />
      <ROICalculatorSection />

      {/* ── Other ways to drink Cypher ──────────────────────────────── */}
      <TeaMatchaSection />
      <CapsulesMachinesSection />
      <PantryGearSection />

      {/* ── Brand soul: the name is a code → the story ──────────────── */}
      <CipherMarquee />
      <CypherCode />
      <AboutSection />
      <SourcingStory />
      <WorldDispatch />

      {/* ── Recognition: the Nobility Collection honours wall ───────── */}
      <HonoursWall />

      {/* ── Learn & retain ──────────────────────────────────────────── */}
      <SheetRule tone="cobalt" />
      <AcademySection />
      <BrewGuidesSection />

      {/* ── Seasonal ritual: the December advent calendar ───────────── */}
      <AdventCalendar />

      {/* ── Discovery extras ────────────────────────────────────────── */}
      <FlavourSection />
      <CollectionsSection />
      <MerchSection />
      <GiftsSection />

      {/* ── Nabtih Sister World (Visually Separate) ─────────────────── */}
      <SheetRule tone="cherry" />
      <NabtihSection />

      <SiteFooter />
    </div>
  );
}
