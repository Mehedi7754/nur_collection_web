"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch("/api/orders");
        if (res.status === 401) {
          router.push("/login?returnUrl=/orders");
          return;
        }
        const data = await res.json();
        if (Array.isArray(data)) {
          setOrders(data);
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, [router]);

  if (loading) return (
    <div className="pt-40 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-gray-100 rounded-xl w-64" />
          <div className="h-40 bg-gray-50 rounded-3xl" />
          <div className="h-40 bg-gray-50 rounded-3xl" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-36 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 text-[10px] text-gray-400 uppercase tracking-[0.3em] font-black mb-4">
              <Link href="/profile" className="hover:text-black transition-colors">Profile</Link>
              <div className="w-1 h-1 bg-gray-300 rounded-full" />
              <span className="text-black">Order History</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-black tracking-tighter uppercase">Your Orders</h1>
          </div>
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-5 py-3 rounded-2xl">
             <div className="w-9 h-9 bg-black rounded-lg flex items-center justify-center">
                <Package className="text-white" size={16} />
             </div>
             <div>
                <p className="text-black text-sm font-black leading-none">{orders.length}</p>
                <p className="text-gray-400 text-[8px] uppercase font-black tracking-widest">Total Orders</p>
             </div>
          </div>
        </div>

        <div className="space-y-5">
          {orders.length === 0 ? (
            <div className="text-center py-24 bg-gray-50 border border-gray-100 rounded-3xl">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 border border-gray-100 shadow-sm">
                <Package size={36} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-black text-black mb-2 uppercase tracking-tight">No orders yet</h3>
              <p className="text-gray-400 text-sm mb-8 max-w-xs mx-auto font-medium">Your collection starts here. Explore our premium arrivals.</p>
              <Link href="/shop" className="inline-flex items-center gap-3 bg-black text-white px-8 py-3.5 text-xs font-black uppercase tracking-[0.2em] rounded-xl hover:bg-gray-800 transition-all">
                Shop Now <ChevronRight size={14} />
              </Link>
            </div>
          ) : (
            orders.map((order, idx) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className="group bg-gray-50 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all rounded-2xl overflow-hidden"
              >
                <div className="p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                    <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-black">Reference</span>
                        <span className="text-black font-black text-sm tracking-tight truncate">#{order._id.slice(-8).toUpperCase()}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-black">Date</span>
                        <span className="text-black font-bold text-sm">{new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-black">Total</span>
                        <span className="text-black font-black text-base tracking-tighter">৳{order.totalPrice}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-black">Status</span>
                        <div className="flex items-center gap-2">
                           <div className={`w-2 h-2 rounded-full ${
                             order.status === "delivered" ? "bg-green-500" :
                             order.status === "pending" ? "bg-yellow-500" : "bg-blue-500"
                           }`} />
                           <span className="text-black font-black text-[10px] uppercase tracking-widest">{order.status}</span>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/orders/${order._id}`}
                      className="h-12 px-6 bg-black text-white font-black text-[10px] tracking-[0.2em] uppercase rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-all active:scale-95"
                    >
                      Details <ChevronRight size={12} />
                    </Link>
                  </div>

                  {/* Items Strip */}
                  <div className="mt-6 pt-5 border-t border-gray-200/50 flex items-center justify-between">
                    <div className="flex -space-x-3 overflow-hidden">
                      {order.orderItems.slice(0, 5).map((item: any, idx: number) => (
                        <div
                          key={idx}
                          className="relative w-11 h-11 rounded-lg border-2 border-white bg-gray-100 overflow-hidden shadow-sm"
                          style={{ zIndex: order.orderItems.length - idx }}
                        >
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="44px" />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 text-gray-400 font-black text-[9px] uppercase tracking-widest">
                       <span>{order.orderItems.length} {order.orderItems.length === 1 ? "Item" : "Items"}</span>
                       <div className="w-1 h-1 bg-gray-200 rounded-full" />
                       <span>{order.paymentMethod}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
