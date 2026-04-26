"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, ChevronRight, ShieldCheck, Truck, RotateCcw, Minus, Plus, Share2 } from "lucide-react";
import { Product } from "@/components/ui/ProductCard";
import ProductCard from "@/components/ui/ProductCard";

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${slug}`);
        const data = await res.json();
        setProduct(data);
        if (data.sizes?.length > 0) setSelectedSize(data.sizes[0]);

        // Fetch related products
        const relatedRes = await fetch(`/api/products?category=${data.category.slug}&limit=4`);
        const relatedData = await relatedRes.json();
        setRelatedProducts(relatedData.filter((p: Product) => p._id !== data._id));
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  if (loading) return (
    <div className="pt-40 pb-24 container-wide grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
       <div className="aspect-[4/5] bg-gray-100 rounded-2xl" />
       <div className="space-y-6">
          <div className="h-10 bg-gray-100 rounded w-3/4" />
          <div className="h-6 bg-gray-100 rounded w-1/4" />
          <div className="h-32 bg-gray-100 rounded w-full" />
       </div>
    </div>
  );
  
  if (!product) return <div className="pt-40 pb-24 text-center min-h-screen">Product not found</div>;

  return (
    <div className="pt-32 lg:pt-40 pb-24 bg-white">
      <div className="container-wide">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] text-gray-400 uppercase font-black tracking-widest mb-10">
          <a href="/" className="hover:text-black transition-colors">Home</a>
          <ChevronRight size={10} />
          <a href="/shop" className="hover:text-black transition-colors">Shop</a>
          <ChevronRight size={10} />
          <span className="text-black">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left: Image Gallery */}
          <div className="flex-1 space-y-4">
             <div className="relative aspect-[4/5] bg-gray-50 rounded-2xl overflow-hidden group">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
             </div>
             <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 aspect-[4/5] rounded-lg overflow-hidden border-2 shrink-0 transition-all ${selectedImage === idx ? "border-black shadow-lg" : "border-transparent grayscale hover:grayscale-0"}`}
                  >
                    <Image src={img} alt={`${product.name} ${idx}`} fill className="object-cover" />
                  </button>
                ))}
             </div>
          </div>

          {/* Right: Info */}
          <div className="flex-1 flex flex-col pt-4">
            <div className="mb-8">
               <div className="flex items-center gap-3 mb-4">
                  <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter border border-emerald-100">
                    In Stock
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">SKU: NC-{product._id.slice(-6).toUpperCase()}</span>
               </div>
               <h1 className="text-3xl lg:text-5xl font-black text-black leading-tight mb-2 uppercase tracking-tighter">
                 {product.name}
               </h1>
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-3xl lg:text-4xl font-black text-black">BDT {product.price}</span>
              {product.compareAtPrice && (
                <span className="text-xl text-gray-400 line-through">BDT {product.compareAtPrice}</span>
              )}
            </div>

            <div className="prose prose-sm text-gray-500 max-w-none mb-10 pb-10 border-b border-gray-100">
              <p className="leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <h4 className="text-black text-xs font-black tracking-widest uppercase mb-4">Select Size</h4>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[60px] h-12 flex items-center justify-center border-2 text-sm font-black transition-all rounded-sm ${selectedSize === size ? "bg-black text-white border-black shadow-lg" : "border-gray-100 text-gray-400 hover:border-black hover:text-black"}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-4 mb-10">
               <div className="flex gap-4">
                  {/* Quantity */}
                  <div className="h-14 w-36 border-2 border-gray-100 rounded-sm flex items-center justify-between px-4">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-gray-400 hover:text-black transition-colors"
                      disabled={quantity <= 1}
                    > <Minus size={18} /> </button>
                    <span className="text-black font-black">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-gray-400 hover:text-black transition-colors"
                    > <Plus size={18} /> </button>
                  </div>
                  <button className="flex-1 bg-white border-2 border-black text-black font-black uppercase tracking-widest text-xs h-14 hover:bg-black hover:text-white transition-all shadow-sm active:scale-95">
                    Add to Cart
                  </button>
               </div>
               <button className="w-full h-16 bg-black text-white font-black uppercase tracking-[0.2em] text-sm hover:bg-gray-800 transition-all shadow-xl active:scale-95 rounded-sm">
                 Buy It Now
               </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <Truck className="text-gray-900" size={20} />
                <span className="text-[10px] font-black uppercase tracking-tighter text-gray-600">Fast Delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="text-gray-900" size={20} />
                <span className="text-[10px] font-black uppercase tracking-tighter text-gray-600">Easy Returns</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-gray-900" size={20} />
                <span className="text-[10px] font-black uppercase tracking-tighter text-gray-600">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <div className="flex flex-col items-center mb-16">
              <h2 className="text-2xl lg:text-4xl font-black text-black tracking-tighter uppercase mb-4">YOU MAY ALSO LIKE</h2>
              <div className="w-20 h-1.5 bg-black" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
