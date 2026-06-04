import AnnouncementBar from '@/components/sections/AnnouncementBar';
import SiteHeader from '@/components/sections/SiteHeader';
import HeroSlider from '@/components/sections/HeroSlider';
import RoastStrip from '@/components/sections/RoastStrip';
import ProductsSection from '@/components/sections/ProductsSection';
import FlavourSection from '@/components/sections/FlavourSection';
import CollectionsSection from '@/components/sections/CollectionsSection';
import AcademySection from '@/components/sections/AcademySection';
import NabtihSection from '@/components/sections/NabtihSection';
import MerchSection from '@/components/sections/MerchSection';
import AboutSection from '@/components/sections/AboutSection';
import SubscriptionSection from '@/components/sections/SubscriptionSection';
import ROICalculatorSection from '@/components/sections/ROICalculatorSection';
import SiteFooter from '@/components/sections/SiteFooter';

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <AnnouncementBar />
      <SiteHeader />
      <HeroSlider />
      <RoastStrip />
      <ProductsSection />
      <FlavourSection />
      <CollectionsSection />
      <AcademySection />
      <NabtihSection />
      <MerchSection />
      <AboutSection />
      <SubscriptionSection />
      <ROICalculatorSection />
      <SiteFooter />
    </div>
  );
}
