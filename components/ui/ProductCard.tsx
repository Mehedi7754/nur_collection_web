"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Search, ChevronRight } from "lucide-react";

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: any;
  sizes?: string[];
  colors?: string[];
  stock: number;
  tags?: string[];
  featured?: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.compareAtPrice 
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) 
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative bg-white overflow-hidden rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
    >
      <Link href={`/product/${product.slug}`} className="block relative aspect-[4/5] overflow-hidden bg-gray-50">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-black text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-tighter z-10">
            {discount}% OFF
          </div>
        )}

        {/* Hover Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
           <button className="w-8 h-8 bg-white/90 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors">
             <Heart size={14} />
           </button>
           <button className="w-8 h-8 bg-white/90 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors">
             <Search size={14} />
           </button>
        </div>
      </Link>

      <div className="p-4 flex flex-col h-full bg-white relative">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-tighter border border-emerald-100">
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
          <div className="flex items-center gap-1">
             {[1,2,3,4,5].map((s) => (
               <div key={s} className={`w-1.5 h-1.5 rounded-full ${s <= 4 ? "bg-black" : "bg-gray-200"}`} />
             ))}
          </div>
        </div>

        <Link href={`/product/${product.slug}`} className="block mb-2">
          <h3 className="text-xs lg:text-sm font-bold text-gray-800 line-clamp-2 leading-tight group-hover:text-black transition-colors">{product.name}</h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm lg:text-base font-black text-black">BDT {product.price}</span>
          {product.compareAtPrice && (
            <span className="text-[10px] lg:text-xs text-gray-400 line-through">BDT {product.compareAtPrice}</span>
          )}
        </div>
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            window.location.href = `/product/${product.slug}`;
          }}
          className="w-full bg-black text-white py-3.5 text-[10px] font-black tracking-[0.2em] uppercase hover:bg-gray-800 transition-all mt-auto rounded-xl active:scale-95 shadow-lg flex items-center justify-center gap-2 group/btn"
        >
          Buy Now <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
