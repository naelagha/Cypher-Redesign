import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import HeroSlider from '@/components/sections/HeroSlider';
import RoastStrip from '@/components/sections/RoastStrip';
import BrandManifesto from '@/components/sections/BrandManifesto';
import JourneyRouter from '@/components/sections/JourneyRouter';
import BestSellersSection from '@/components/sections/BestSellersSection';
import ProductsSection from '@/components/sections/ProductsSection';
import ExperienceSeals from '@/components/sections/ExperienceSeals';
import TeaMatchaSection from '@/components/sections/TeaMatchaSection';
import CapsulesMachinesSection from '@/components/sections/CapsulesMachinesSection';
import FlavourSection from '@/components/sections/FlavourSection';
import CollectionsSection from '@/components/sections/CollectionsSection';
import AcademySection from '@/components/sections/AcademySection';
import BrewGuidesSection from '@/components/sections/BrewGuidesSection';
import NabtihSection from '@/components/sections/NabtihSection';
import MerchSection from '@/components/sections/MerchSection';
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

      {/* ── Cypher Urban Roastery World ─────────────────────────────── */}
      <HeroSlider />
      <RoastStrip />
      <BrandManifesto />
      <JourneyRouter />
      <BestSellersSection />
      <ProductsSection />
      <ExperienceSeals />
      <SheetRule tone="green" />
      <TeaMatchaSection />
      <CapsulesMachinesSection />
      <FlavourSection />
      <CollectionsSection />
      <SubscriptionSection />
      <ROICalculatorSection />
      <AcademySection />
      <BrewGuidesSection />
      <SheetRule tone="cobalt" />
      <MerchSection />
      <AboutSection />

      {/* ── Nabtih Sister World (Visually Separate) ─────────────────── */}
      <SheetRule tone="cherry" />
      <NabtihSection />

      <SiteFooter />
    </div>
  );
}
