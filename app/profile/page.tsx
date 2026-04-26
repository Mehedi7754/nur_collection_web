"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Package, MapPin, ChevronRight, LogOut } from "lucide-react";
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
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [router]);

  const handleLogout = async () => {
    // Logic to clear cookie and redirect
    // For simplicity, we'll just redirect to a logout route if implemented
    document.cookie = "session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/");
    router.refresh();
  };

  if (loading) return <div className="pt-32 pb-24 text-center text-white bg-black min-h-screen">Loading Profile...</div>;
  if (!user) return null;

  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl lg:text-7xl font-black text-white tracking-tighter mb-16 underline decoration-primary">MY ACCOUNT</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* User Info Card */}
          <div className="bg-white/5 border border-white/10 p-10 h-fit">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
              <User size={40} className="text-primary" />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tighter mb-2 uppercase">{user.name}</h2>
            <p className="text-gray-500 font-bold text-xs tracking-widest uppercase mb-8 flex items-center gap-2">
              <Mail size={14} /> {user.email}
            </p>
            
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-between group p-4 border border-white/10 hover:border-red-500 transition-colors"
            >
              <span className="text-xs font-black tracking-widest uppercase group-hover:text-red-500">Sign Out</span>
              <LogOut size={16} className="text-gray-500 group-hover:text-red-500" />
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/orders" className="flex items-center justify-between p-8 bg-white/5 border border-white/10 hover:border-primary transition-all group">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center">
                  <Package size={24} className="group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white tracking-tighter uppercase mb-1">My Orders</h3>
                  <p className="text-gray-500 text-xs uppercase tracking-widest">Track & view past purchases</p>
                </div>
              </div>
              <ChevronRight size={24} className="text-gray-700 group-hover:text-primary transition-colors" />
            </Link>

            <Link href="/address" className="flex items-center justify-between p-8 bg-white/5 border border-white/10 hover:border-primary transition-all group">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center">
                  <MapPin size={24} className="group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white tracking-tighter uppercase mb-1">Address Book</h3>
                  <p className="text-gray-500 text-xs uppercase tracking-widest">Manage your shipping addresses</p>
                </div>
              </div>
              <ChevronRight size={24} className="text-gray-700 group-hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
