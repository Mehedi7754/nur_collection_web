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
        setProducts(data.slice(0, 4)); // Get 4 dummy products
      } catch (error) {
        console.error("Failed to fetch polo products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPoloProducts();
  }, []);

  return (
    <section className="py-12 bg-white">
      <div className="container-wide">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl font-black text-black tracking-widest uppercase mb-2">POLO SHIRT</h2>
          <div className="w-16 h-1.5 bg-black" />
        </div>

        {/* Polo Banner */}
        <Link 
          href="/shop?category=polo"
          className="relative block w-full aspect-[21/9] lg:aspect-[4/1] rounded-3xl overflow-hidden shadow-2xl mb-12 group"
        >
          <Image
            src="/assets/images/polo.png"
            alt="Polo Shirts"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        </Link>
        
        {/* Polo Products */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/4] bg-gray-100 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 text-sm font-medium">
            No polo shirts found. Stay tuned for new arrivals!
          </div>
        )}
      </div>
    </section>
  );
}
