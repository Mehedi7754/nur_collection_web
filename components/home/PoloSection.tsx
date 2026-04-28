"use client";

import { useEffect, useState } from "react";
import ProductCard, { Product } from "@/components/ui/ProductCard";
import Link from "next/link";
import Image from "next/image";

export default function PoloSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPoloProducts() {
      try {
        const res = await fetch("/api/products?category=polo");
        const data = await res.json();
        const validProducts = data.filter((p: any) => p.images && p.images.length > 0 && p.images[0]);
        setProducts(validProducts.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch polo products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPoloProducts();
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className="container-wide">
        <div className="flex flex-col items-center mb-16">
           <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-4">Summer Collection</span>
           <h2 className="text-3xl lg:text-5xl font-black text-black tracking-tighter uppercase mb-6">PREMIUM POLO SHIRTS</h2>
           <div className="w-24 h-2 bg-black rounded-full" />
        </div>

        {/* Polo Banner */}
        <Link 
          href="/shop?category=polo"
          className="relative block w-full aspect-[21/9] lg:aspect-[4/1] rounded-[2rem] overflow-hidden shadow-2xl mb-20 group"
        >
          <Image
            src="/assets/images/polo.png"
            alt="Polo Shirts"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
          />
        </Link>
        
        {/* Polo Products */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/4] bg-gray-50 animate-pulse rounded-[2rem]" />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-12 gap-y-16">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
            <p className="text-gray-400 text-sm font-black uppercase tracking-widest">New arrivals coming soon!</p>
          </div>
        )}

        <div className="mt-10 text-center">
           <Link 
             href="/shop?category=polo"
             className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-black hover:gap-6 transition-all"
           >
             View All Polo Shirts
             
           </Link>
        </div>
      </div>
    </section>
  );
}
