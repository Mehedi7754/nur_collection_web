"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, User, Menu, X, Search, ChevronDown, Phone } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/hooks/useCart";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount } = useCart();

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check auth status
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        setUser(data.user || null);
      } catch {
        setUser(null);
      }
    }
    checkAuth();
  }, [pathname]);

  const categories = [
    { name: "Shirt", href: "/shop?category=shirt" },
    { name: "T-Shirt", href: "/shop?category=t-shirt" },
    { name: "Polo Shirt", href: "/shop?category=polo" },
    { name: "Panjabi", href: "/shop?category=panjabi" },
    { name: "Pant", href: "/shop?category=pant" },
    { name: "Woman Dress", href: "/shop?category=woman-dress" },
    { name: "Baby Dress", href: "/shop?category=baby-dress" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 bg-white transition-all duration-300 ${scrolled ? "shadow-md" : "border-b border-gray-100"}`}>
      {/* Row A: Top Header */}
      <div className="border-b border-gray-50">
        <div className="container-wide h-20 flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="relative w-10 h-10">
              <Image
                src="/assets/images/app_logo.png"
                alt="NUR COLLECTION"
                fill
                className="object-contain"
                priority
                sizes="40px"
              />
            </div>
            <span className="text-2xl font-black tracking-tight text-black hidden sm:block">
              NUR COLLECTION
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:flex flex-col gap-1.5">
            <form
              onSubmit={handleSearch}
              className="relative w-full group"
            >
              <input
                type="text"
                placeholder="Search for premium products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-4 pr-12 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm text-black transition-all shadow-sm group-hover:shadow-md"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full w-12 flex items-center justify-center bg-black text-white hover:bg-gray-800 transition-colors rounded-r-sm"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
            </form>
          </div>

          {/* Icons/Account */}
          <div className="flex items-center gap-6 shrink-0">
            <button
              onClick={() => {
                const query = prompt("Search for products:");
                if (query) router.push(`/shop?search=${encodeURIComponent(query)}`);
              }}
              className="md:hidden text-black hover:scale-110 transition-transform"
            >
              <Search size={24} />
            </button>

            <Link href={user ? "/profile" : "/login"} className="flex items-center gap-3 hover:text-black text-gray-600 transition-colors group">
              <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-gray-50">
                <User size={20} />
              </div>
              <div className="hidden lg:block">
                <p className="text-[10px] uppercase font-bold text-gray-400 leading-none mb-1">
                  {user ? "My Account" : "Sign In"}
                </p>
                <p className="text-xs font-bold text-black leading-none">
                  {user ? user.name?.split(" ")[0] : "Your Account"}
                </p>
              </div>
            </Link>

            <Link href="/cart" className="relative text-black hover:scale-110 transition-transform">
              <ShoppingCart size={26} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>

            <button
              className="lg:hidden text-black"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Row B: Category Navbar */}
      <div className="hidden lg:block bg-white shadow-sm scroll-hide overflow-x-auto">
        <div className="container-wide flex items-center justify-between">
          <div className="flex items-center gap-8 h-12">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="nav-link flex items-center gap-1 group"
              >
                {cat.name}
                <ChevronDown size={14} className="text-gray-400 group-hover:text-black transition-transform group-hover:rotate-180" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 text-black">
             <Phone size={18} className="text-emerald-500" />
             <div className="flex flex-col">
               <span className="text-[8px] uppercase font-bold text-gray-400 leading-none">Hotline:</span>
               <span className="text-xs font-black">01718100039</span>
             </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8 pb-6 border-b">
                <span className="text-xl font-black text-black tracking-tight">MENU</span>
                <button onClick={() => setIsOpen(false)} className="text-black hover:rotate-90 transition-transform">
                  <X size={28} />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-bold text-gray-800 hover:text-black py-2 border-b border-gray-50 flex items-center justify-between"
                  >
                    {cat.name}
                    <ChevronDown size={18} className="-rotate-90 text-gray-300" />
                  </Link>
                ))}
              </div>

              <div className="absolute bottom-8 left-6 right-6 pt-8 border-t">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">Contact Us</p>
                 <div className="flex items-center justify-center gap-3 text-black">
                   <Phone size={20} className="text-emerald-500" />
                   <span className="text-xl font-black">01718100039</span>
                 </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
