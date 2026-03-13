import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import BenefitsStrip from "@/components/BenefitsStrip";
import ProductsSection from "@/components/ProductsSection";
import PromoBanner from "@/components/PromoBanner";
import CombosSection from "@/components/CombosSection";
import ReviewsSection from "@/components/ReviewsSection";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroBanner />
      <BenefitsStrip />
      <ProductsSection />
      <PromoBanner />
      <CombosSection />
      <ReviewsSection />
      <AboutSection />
      <FaqSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
