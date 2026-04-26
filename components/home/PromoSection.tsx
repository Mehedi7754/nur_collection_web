"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";

export default function PromoSection() {
  return (
    <section className="py-12 bg-white flex flex-col items-center">
      <div className="container-wide w-full">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl font-black text-black tracking-widest uppercase mb-2">VISIT SHOWROOM</h2>
          <div className="w-16 h-1.5 bg-black" />
        </div>

        <Link 
          href="https://maps.google.com/?q=NUR+COLLECTION+Dhaka"
          target="_blank"
          className="relative block w-full aspect-[21/9] lg:aspect-[4/1] rounded-3xl overflow-hidden shadow-2xl group"
        >
          {/* Background Image */}
          <Image
            src="/assets/images/shop.png"
            alt="Showroom Location"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          
          {/* Subtle Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          
          {/* Floating Label - Optional, but keeps it "Showroom" */}
          <div className="absolute bottom-6 right-8 bg-black text-white px-6 py-3 rounded-sm font-black text-xs tracking-widest uppercase shadow-xl transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
             Visit showroom
          </div>
        </Link>
      </div>
    </section>
  );
}
