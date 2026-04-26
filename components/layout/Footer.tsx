"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, ChevronUp, Phone, Mail, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#f9fafb] border-t border-gray-100 pt-20 pb-10">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-black tracking-tighter">NUR COLLECTION</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-medium">
              Bangladesh's premium fashion destination. We believe in quality, modesty, and modern aesthetics.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all shadow-sm">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-black font-black mb-8 text-xs uppercase tracking-[0.2em]">Quick Links</h4>
            <ul className="space-y-4">
              {['Shop All', 'New Arrivals', 'Featured Products', 'Categories', 'Size Guide'].map((item) => (
                <li key={item}>
                  <Link href="/shop" className="text-gray-500 text-sm font-bold hover:text-black transition-colors uppercase tracking-wider">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-black font-black mb-8 text-xs uppercase tracking-[0.2em]">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-500 text-sm font-bold">
                <Phone size={18} className="text-black" />
                <span>+880 9638 090000</span>
              </li>
              <li className="flex gap-3 text-gray-500 text-sm font-bold">
                <Mail size={18} className="text-black" />
                <span>info@nurcollection.com</span>
              </li>
              <li className="flex gap-3 text-gray-500 text-sm font-bold">
                <MapPin size={18} className="text-black" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-black font-black mb-8 text-xs uppercase tracking-[0.2em]">Newsletter</h4>
            <p className="text-gray-500 text-sm font-medium mb-6">Join our community for exclusive offers and updates.</p>
            <div className="relative">
               <input
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                className="w-full h-12 bg-white border border-gray-200 text-black px-4 text-[10px] font-bold outline-none focus:border-black transition-colors uppercase tracking-widest"
              />
              <button className="absolute right-1 top-1 bottom-1 bg-black text-white px-6 text-[10px] font-black hover:bg-gray-800 transition-colors uppercase tracking-widest">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
            © {new Date().getFullYear()} NUR COLLECTION. DESIGNED FOR EXCELLENCE.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className="text-gray-400 text-[10px] font-black uppercase tracking-widest hover:text-black transition-colors">Privacy</Link>
            <Link href="/terms" className="text-gray-400 text-[10px] font-black uppercase tracking-widest hover:text-black transition-colors">Terms</Link>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 z-50 hover:scale-110 active:scale-90 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <ChevronUp size={24} />
      </button>
    </footer>
  );
}
