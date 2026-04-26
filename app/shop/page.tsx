"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard, { Product } from "@/components/ui/ProductCard";
import { Search, SlidersHorizontal, ChevronDown, LayoutGrid } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<{ name: string; slug: string }[]>([]);
  
  const currentCategory = searchParams.get("category");
  const currentSort = searchParams.get("sort") || "newest";

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch(`/api/products?${searchParams.toString()}`),
          fetch("/api/categories")
        ]);
        const prodData = await prodRes.json();
        const catData = await catRes.json();
        setProducts(prodData);
        setCategories(catData);
      } catch (error) {
        console.error("Failed to fetch shop data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [searchParams]);

  return (
    <div className="pt-40 pb-24 bg-white min-h-screen">
      <div className="container-wide">
        <div className="mb-12 flex flex-col items-center">
          <h1 className="text-3xl lg:text-5xl font-black text-black tracking-tighter mb-4 uppercase text-center">
            {currentCategory ? currentCategory.replace("-", " ") : "ALL COLLECTIONS"}
          </h1>
          <div className="w-16 h-1 bg-black mb-4" />
          <p className="text-gray-400 text-[10px] font-black tracking-[0.2em] uppercase">
             {products.length} Items Found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-40 space-y-10">
              {/* Category Filter */}
              <div>
                <h4 className="text-black text-xs font-black tracking-widest uppercase mb-6 flex items-center gap-2 border-b pb-4">
                   CATEGORIES
                </h4>
                <div className="flex flex-col gap-3">
                  <a
                    href="/shop"
                    className={`text-xs uppercase font-bold tracking-wider transition-colors py-1 ${!currentCategory ? "text-black border-l-2 border-black pl-3" : "text-gray-400 hover:text-black hover:pl-3"}`}
                  >
                    All Collections
                  </a>
                  {categories.map((cat) => (
                    <a
                      key={cat.slug}
                      href={`/shop?category=${cat.slug}`}
                      className={`text-xs uppercase font-bold tracking-wider transition-colors py-1 ${currentCategory === cat.slug ? "text-black border-l-2 border-black pl-3" : "text-gray-400 hover:text-black hover:pl-3"}`}
                    >
                      {cat.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Sort Filter */}
              <div>
                <h4 className="text-black text-xs font-black tracking-widest uppercase mb-6 border-b pb-4">Sort By</h4>
                <div className="flex flex-col gap-3">
                  {[
                    { label: "Newest Arrivals", value: "newest" },
                    { label: "Price: Low to High", value: "price-low" },
                    { label: "Price: High to Low", value: "price-high" },
                  ].map((option) => (
                    <a
                      key={option.value}
                      href={`/shop?${new URLSearchParams({ ...Object.fromEntries(searchParams.entries()), sort: option.value }).toString()}`}
                      className={`text-xs uppercase font-bold tracking-wider transition-colors py-1 ${currentSort === option.value ? "text-black border-l-2 border-black pl-3" : "text-gray-400 hover:text-black hover:pl-3"}`}
                    >
                      {option.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Grid */}
          <main className="flex-1">
            <div className="flex justify-end mb-8">
               <div className="flex items-center gap-2 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                  <LayoutGrid size={14} />
                  Grid View
               </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-[4/5] bg-gray-50 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-10">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 border border-gray-100 bg-gray-50/50 rounded-2xl">
                <Search size={48} className="mx-auto text-gray-200 mb-6" />
                <h3 className="text-xl font-black text-black mb-2 uppercase tracking-tighter">No products found</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Try adjusting your filters</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="bg-white min-h-screen pt-40 text-center text-black font-black uppercase tracking-widest">Loading Shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
