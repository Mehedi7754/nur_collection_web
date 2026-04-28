"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, ChevronRight, ShieldCheck, Truck, RotateCcw, Minus, Plus, Share2, Star } from "lucide-react";
import { Product } from "@/components/ui/ProductCard";
import ProductCard from "@/components/ui/ProductCard";
import { useCart } from "@/hooks/useCart";
import { useRouter } from "next/navigation";

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (!res.ok) {
          setProduct(null);
          return;
        }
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

  const handleAddToCart = () => {
    if (!product) return;
    setAdding(true);
    addToCart(product, quantity, selectedSize);
    setTimeout(() => {
      setAdding(false);
      router.push("/cart");
    }, 300);
  };

  const handleBuyNow = async () => {
    if (!product) return;
    
    // Check if user is logged in
    const authRes = await fetch("/api/auth/me");
    const authData = await authRes.json();
    
    if (!authData.user) {
      router.push(`/login?returnUrl=/product/${slug}`);
      return;
    }

    addToCart(product, quantity, selectedSize);
    router.push("/checkout");
  };

  if (loading) return (
    <div className="pt-40 pb-24 container-wide grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
       <div className="aspect-[4/5] bg-gray-100 rounded-3xl" />
       <div className="space-y-6">
          <div className="h-12 bg-gray-100 rounded-xl w-3/4" />
          <div className="h-8 bg-gray-100 rounded-xl w-1/4" />
          <div className="h-48 bg-gray-100 rounded-3xl w-full" />
       </div>
    </div>
  );
  
  if (!product) return <div className="pt-40 pb-24 text-center min-h-screen font-black uppercase tracking-widest text-gray-400">Product not found</div>;

  return (
    <div className="pt-32 lg:pt-40 pb-24 bg-white selection:bg-black selection:text-white">
      <div className="container-wide">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-3 text-[10px] text-gray-400 uppercase font-black tracking-[0.2em] mb-12">
          <a href="/" className="hover:text-black transition-colors">Home</a>
          <ChevronRight size={12} className="text-gray-200" />
          <a href="/shop" className="hover:text-black transition-colors">Shop</a>
          <ChevronRight size={12} className="text-gray-200" />
          <span className="text-black font-black">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Image Gallery */}
          <div className="flex-1 space-y-6">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="relative aspect-[4/5] bg-gray-50 rounded-[2rem] overflow-hidden group shadow-2xl"
             >
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  priority
                />
                <div className="absolute top-6 left-6 flex flex-col gap-3">
                   {product.compareAtPrice && (
                     <span className="bg-black text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-xl">
                       {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}% OFF
                     </span>
                   )}
                </div>
             </motion.div>
             <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-24 aspect-[4/5] rounded-2xl overflow-hidden border-2 shrink-0 transition-all duration-500 ${selectedImage === idx ? "border-black scale-105 shadow-xl" : "border-transparent grayscale opacity-50 hover:opacity-100 hover:grayscale-0 hover:scale-105"}`}
                  >
                    <Image src={img} alt={`${product.name} ${idx}`} fill sizes="96px" className="object-cover" />
                  </button>
                ))}
             </div>
          </div>

          {/* Right: Info */}
          <div className="flex-1 flex flex-col pt-2">
            <div className="mb-10">
               <div className="flex items-center gap-4 mb-6">
                  <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-emerald-100 shadow-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    In Stock
                  </span>
                  <span className="text-gray-200">|</span>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={14} className={s <= 4 ? "fill-black text-black" : "text-gray-200"} />
                    ))}
                    <span className="text-[10px] font-black ml-2 text-gray-400">(24 Reviews)</span>
                  </div>
               </div>
               <h1 className="text-4xl lg:text-6xl font-black text-black leading-[1.1] mb-6 uppercase tracking-tighter">
                 {product.name}
               </h1>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">SKU: NC-{product._id.slice(-8).toUpperCase()}</p>
            </div>

            <div className="flex items-baseline gap-6 mb-12">
              <span className="text-4xl lg:text-5xl font-black text-black tracking-tighter">BDT {product.price}</span>
              {product.compareAtPrice && (
                <span className="text-2xl text-gray-300 line-through font-medium">BDT {product.compareAtPrice}</span>
              )}
            </div>

            <div className="prose prose-neutral text-gray-500 max-w-none mb-12 pb-12 border-b border-gray-100">
              <p className="leading-[1.8] text-sm lg:text-base font-medium">{product.description}</p>
            </div>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-black text-xs font-black tracking-[0.2em] uppercase">Select Size</h4>
                  <button className="text-[10px] font-black text-gray-400 hover:text-black uppercase tracking-widest underline underline-offset-4">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-4">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[70px] h-14 flex items-center justify-center border-2 text-sm font-black transition-all duration-300 rounded-xl ${selectedSize === size ? "bg-black text-white border-black shadow-2xl scale-105" : "border-gray-100 text-gray-400 hover:border-black hover:text-black hover:scale-105"}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-6 mb-12">
               <div className="flex gap-4">
                  {/* Quantity */}
                  <div className="h-16 w-40 border-2 border-gray-100 rounded-2xl flex items-center justify-between px-6 bg-gray-50/50">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-gray-400 hover:text-black transition-colors"
                      disabled={quantity <= 1}
                    > <Minus size={20} /> </button>
                    <span className="text-black font-black text-lg">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-gray-400 hover:text-black transition-colors"
                    > <Plus size={20} /> </button>
                  </div>
                  <button 
                    onClick={handleAddToCart}
                    disabled={adding}
                    className="flex-1 bg-white border-2 border-black text-black font-black uppercase tracking-[0.2em] text-xs h-16 hover:bg-black hover:text-white transition-all shadow-xl active:scale-95 rounded-2xl flex items-center justify-center gap-3"
                  >
                    <ShoppingCart size={18} />
                    {adding ? "Adding..." : "Add to Cart"}
                  </button>
               </div>
               <button 
                 onClick={handleBuyNow}
                 className="w-full h-20 bg-black text-white font-black uppercase tracking-[0.3em] text-sm hover:bg-gray-800 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.2)] active:scale-[0.98] rounded-2xl flex items-center justify-center gap-4"
               >
                 Buy It Now
                 <ChevronRight size={20} />
               </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-100">
              <div className="flex flex-col items-center text-center gap-4 p-6 rounded-3xl bg-gray-50/50 border border-transparent hover:border-gray-100 transition-all">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg"><Truck className="text-black" size={24} /></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Fast Global Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-4 p-6 rounded-3xl bg-gray-50/50 border border-transparent hover:border-gray-100 transition-all">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg"><RotateCcw className="text-black" size={24} /></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">30-Day Easy Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-4 p-6 rounded-3xl bg-gray-50/50 border border-transparent hover:border-gray-100 transition-all">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg"><ShieldCheck className="text-black" size={24} /></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <div className="flex flex-col items-center mb-20">
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-4">Complete the Look</span>
               <h2 className="text-3xl lg:text-5xl font-black text-black tracking-tighter uppercase mb-6">YOU MAY ALSO LIKE</h2>
               <div className="w-24 h-2 bg-black rounded-full" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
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
