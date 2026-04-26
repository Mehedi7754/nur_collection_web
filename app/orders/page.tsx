"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, ChevronRight, Clock, CheckCircle2, Truck, XCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch("/api/orders");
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
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="text-yellow-500" size={16} />;
      case "paid": return <CheckCircle2 className="text-green-500" size={16} />;
      case "shipped": return <Truck className="text-blue-500" size={16} />;
      case "delivered": return <CheckCircle2 className="text-green-500" size={16} />;
      case "cancelled": return <XCircle className="text-red-500" size={16} />;
      default: return <Clock className="text-gray-500" size={16} />;
    }
  };

  if (loading) return <div className="pt-32 pb-24 text-center text-white bg-black min-h-screen">Loading Orders...</div>;

  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest mb-12">
          <Link href="/profile" className="hover:text-white transition-colors">Profile</Link>
          <ChevronRight size={10} />
          <span className="text-white font-bold">My Orders</span>
        </div>

        <h1 className="text-4xl lg:text-7xl font-black text-white tracking-tighter mb-16">ORDER HISTORY</h1>

        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-24 bg-white/5 border border-white/10">
              <Package size={48} className="mx-auto text-gray-800 mb-6" />
              <h3 className="text-xl font-bold text-white mb-2 uppercase">No orders yet</h3>
              <p className="text-gray-500 text-sm mb-8">You haven't placed any orders with us yet.</p>
              <Link href="/shop" className="btn-outline text-[10px] tracking-widest">START SHOPPING</Link>
            </div>
          ) : (
            orders.map((order) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 hover:border-white/20 transition-all overflow-hidden"
              >
                <div className="p-6 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Order ID</span>
                    <span className="text-white font-black text-sm tracking-tight">{order._id.toUpperCase()}</span>
                    <span className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/5 px-4 py-2 border border-white/10 w-fit">
                    {getStatusIcon(order.status)}
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">
                      {order.status}
                    </span>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Total Amount</span>
                    <span className="text-2xl font-black text-white tracking-tighter">${order.totalPrice}</span>
                  </div>

                  <Link 
                    href={`/orders/${order._id}`}
                    className="flex items-center gap-2 text-primary font-black text-[10px] tracking-widest hover:text-white transition-colors uppercase border border-primary/20 px-6 py-4"
                  >
                    View Details <ChevronRight size={14} />
                  </Link>
                </div>
                
                {/* Mini Preview of items */}
                <div className="bg-black/40 p-4 lg:px-10 flex gap-4 overflow-x-auto border-t border-white/5">
                  {order.orderItems.map((item: any, idx: number) => (
                    <div key={idx} className="relative w-12 h-16 bg-gray-900 border border-white/10 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover opacity-60" />
                    </div>
                  ))}
                  {order.orderItems.length > 5 && (
                    <div className="flex items-center text-[10px] text-gray-500 font-bold tracking-widest px-2 uppercase">
                      + {order.orderItems.length - 5} MORE
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
