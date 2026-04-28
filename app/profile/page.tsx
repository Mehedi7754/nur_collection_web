"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Package, MapPin, ChevronRight, LogOut, ShoppingBag, Heart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
        } else {
          router.push("/login?returnUrl=/profile");
        }
      } catch (error) {
        console.error(error);
        router.push("/login?returnUrl=/profile");
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {}
    document.cookie = "session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/");
    router.refresh();
  };

  if (loading) return (
    <div className="pt-40 pb-24 text-center bg-white min-h-screen">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full" />
        <div className="h-6 bg-gray-100 rounded w-40" />
        <div className="h-4 bg-gray-100 rounded w-60" />
      </div>
    </div>
  );
  if (!user) return null;

  const menuItems = [
    { icon: Package, title: "My Orders", desc: "Track & view past purchases", href: "/orders" },
    { icon: ShoppingBag, title: "Shopping Cart", desc: "View items in your cart", href: "/cart" },
    { icon: Heart, title: "Wishlist", desc: "Your favourite items", href: "#" },
    { icon: MapPin, title: "Address Book", desc: "Manage your shipping addresses", href: "#" },
  ];

  return (
    <div className="pt-36 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 text-[10px] text-gray-400 uppercase tracking-[0.3em] font-black mb-10">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <div className="w-1 h-1 bg-gray-300 rounded-full" />
          <span className="text-black">My Account</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* User Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 border border-gray-100 p-8 rounded-3xl h-fit"
          >
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-5 shadow-lg">
                <span className="text-white text-2xl font-black">{user.name?.charAt(0).toUpperCase()}</span>
              </div>
              <h2 className="text-xl font-black text-black tracking-tight mb-1 uppercase">{user.name}</h2>
              <p className="text-gray-400 font-bold text-[10px] tracking-widest uppercase flex items-center gap-1.5">
                <Mail size={12} /> {user.email}
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3.5 border border-gray-200 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </motion.div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Quick Actions</h3>
            {menuItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  href={item.href}
                  className="flex items-center justify-between p-6 bg-gray-50 border border-gray-100 hover:border-black hover:shadow-md transition-all group rounded-2xl"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-100 shadow-sm group-hover:bg-black group-hover:border-black transition-all">
                      <item.icon size={20} className="text-gray-400 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-black tracking-tight uppercase mb-0.5">{item.title}</h3>
                      <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-black transition-colors" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
