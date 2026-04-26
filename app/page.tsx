import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoSection from "@/components/home/PromoSection";
import PoloSection from "@/components/home/PoloSection";

export default function Home() {
  return (
    <div className="flex flex-col bg-white">
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoSection />
      <PoloSection />
      
      {/* Brands / Values Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div className="space-y-4">
            <h4 className="text-black font-black text-xs tracking-widest uppercase">Ethical Sourcing</h4>
            <p className="text-gray-500 text-xs leading-relaxed font-medium">We partner with factories that prioritize worker safety and fair wages.</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-black font-black text-xs tracking-widest uppercase">Premium Quality</h4>
            <p className="text-gray-500 text-xs leading-relaxed font-medium">Every garment is tested for durability and comfort before it reaches you.</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-black font-black text-xs tracking-widest uppercase">Fast Delivery</h4>
            <p className="text-gray-500 text-xs leading-relaxed font-medium">Worldwide shipping with tracked and secure delivery partners.</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-black font-black text-xs tracking-widest uppercase">Secure Payment</h4>
            <p className="text-gray-500 text-xs leading-relaxed font-medium">Your transactions are protected by industry-standard encryption.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
