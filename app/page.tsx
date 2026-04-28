import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoSection from "@/components/home/PromoSection";
import PoloSection from "@/components/home/PoloSection";
import ShirtSection from "@/components/home/ShirtSection";

export default function Home() {
  return (
    <div className="flex flex-col bg-white">
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoSection />
      <PoloSection />
      <ShirtSection />
      
      {/* Brands / Values Section */}
      
    </div>
  );
}
