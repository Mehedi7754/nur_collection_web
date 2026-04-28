"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const categories = [
  {
    name: "PANJABI",
    slug: "panjabi",
    image: "/assets/images/catagory1.jpeg",
  },
  {
    name: "SHIRT",
    slug: "shirt",
    image: "/assets/images/catagory2.jpeg",
  },
  {
    name: "T-SHIRT",
    slug: "t-shirt",
    image: "/assets/images/catagory3.jpeg",
  },
  {
    name: "POLO SHIRT",
    slug: "polo",
    image: "/assets/images/catagory45.jpeg",
  },
  {
    name: "PANT & TROUSER",
    slug: "pant",
    image: "/assets/images/catagory5.jpeg",
  },
  {
    name: "WOMAN DRESS",
    slug: "woman-dress",
    image: "/assets/images/catagory6.jpeg",
  },
  {
    name: "BABY DRESS",
    slug: "baby-dress",
    image: "/assets/images/catagory7.jpeg",
  },
];

export default function CategoryGrid() {
  return (
    <section className="py-16 bg-white">
      <div className="container-wide">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl font-black text-black tracking-widest uppercase mb-2">TOP CATEGORIES</h2>
          <div className="w-16 h-1.5 bg-black" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 lg:gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href={`/shop?category=${cat.slug}`} className="flex flex-col items-center gap-4 group/link">
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gray-50">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover/link:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Category Label Moved Below */}
                <h3 className="text-xs font-black text-black tracking-widest text-center uppercase group-hover/link:text-gray-500 transition-colors">
                  {cat.name}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
