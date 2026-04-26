"use client";

import { useEffect, useState } from "react";
import ProductCard, { Product } from "@/components/ui/ProductCard";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products?featured=true");
        const data = await res.json();
        setProducts(data.slice(0, 8)); // Limit to 8 featured items
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-20 container-wide">
        <div className="h-8 w-48 bg-gray-100 animate-pulse mb-8 rounded mx-auto" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[3/4] bg-gray-100 animate-pulse rounded-2xl" />
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="container-wide">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-2xl lg:text-4xl font-black text-black tracking-tighter mb-4 text-center uppercase">FEATURED PRODUCTS</h2>
          <div className="w-20 h-1.5 bg-black" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
            <Link href="/shop" className="bg-black text-white px-12 py-4 font-black tracking-widest text-xs uppercase hover:bg-gray-800 transition-all rounded-sm shadow-lg active:scale-95">
              VIEW ALL PRODUCTS
            </Link>
        </div>
      </div>
    </section>
  );
}
