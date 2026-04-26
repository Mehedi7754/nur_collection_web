"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, Package, Clock, MapPin, CreditCard, ShoppingBag, Truck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`/api/orders/${id}`);
        const data = await res.json();
        setOrder(data);
      } catch (error) {
        console.error("Failed to fetch order details:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [id]);

  if (loading) return <div className="pt-32 pb-24 text-center text-white bg-black min-h-screen">Loading Order Details...</div>;
  if (!order) return <div className="pt-32 pb-24 text-center text-white bg-black min-h-screen">Order not found</div>;

  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Link href="/orders" className="text-gray-500 hover:text-white transition-colors text-xs flex items-center gap-2 uppercase tracking-widest font-bold mb-12">
          <ChevronLeft size={14} /> Back to Orders
        </Link>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {order.status}
              </div>
              <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                Placed on {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-4xl lg:text-7xl font-black text-white tracking-tighter">ORDER #{order._id.toUpperCase().slice(-8)}</h1>
          </div>
          
          <div className="flex gap-4">
            <button className="btn-outline text-[10px] tracking-widest px-8 uppercase">Download Invoice</button>
            <button className="bg-white text-black font-black text-[10px] tracking-widest px-8 uppercase hover:bg-primary transition-colors">Track Order</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Order Content */}
          <div className="lg:col-span-2 space-y-12">
            <section className="bg-white/5 border border-white/10 p-10">
              <h3 className="text-xl font-black text-white tracking-tighter mb-8 flex items-center gap-3">
                <ShoppingBag size={20} className="text-primary" /> ORDER ITEMS
              </h3>
              <div className="space-y-8">
                {order.orderItems.map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-6">
                    <div className="relative w-20 aspect-[3/4] bg-gray-900 overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-lg mb-1">{item.name}</h4>
                      <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">
                        {item.size && `Size: ${item.size}`} {item.color && `| Color: ${item.color}`}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">{item.quantity} x ${item.price}</span>
                        <span className="text-white font-black">${item.quantity * item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white/5 border border-white/10 p-10">
                <h3 className="text-xs font-black text-white tracking-widest uppercase mb-6 flex items-center gap-3">
                  <MapPin size={16} className="text-primary" /> Delivery Address
                </h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <p className="text-white font-bold">{order.shippingAddress.fullName}</p>
                  <p>{order.shippingAddress.address}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                  <p>{order.shippingAddress.country}</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-10">
                <h3 className="text-xs font-black text-white tracking-widest uppercase mb-6 flex items-center gap-3">
                  <CreditCard size={16} className="text-primary" /> Payment
                </h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <p className="text-white font-bold">{order.paymentMethod}</p>
                  <p>Transaction Status: <span className="text-primary font-bold uppercase tracking-widest text-[10px]">{order.isPaid ? 'Paid' : 'Pending'}</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Summary */}
          <aside className="lg:col-span-1">
            <div className="bg-white/10 p-10 sticky top-24">
              <h3 className="text-sm font-black tracking-widest uppercase mb-8 border-b border-white/10 pb-4 text-white">Order Summary</h3>
              <div className="space-y-4 pt-4">
                <div className="flex justify-between text-xs uppercase tracking-widest text-gray-400">
                  <span>Items Subtotal</span>
                  <span className="text-white">${order.itemsPrice}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-gray-400">
                  <span>Shipping Fee</span>
                  <span className="text-white">${order.shippingPrice}</span>
                </div>
                <div className="flex justify-between pt-6 mt-6 border-t border-white/10 text-2xl font-black tracking-tighter text-white">
                  <span>TOTAL PAID</span>
                  <span className="text-primary">${order.totalPrice}</span>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/10 text-center">
                <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                  <Truck size={14} className="text-primary" /> Expected Delivery: 3-5 Business Days
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
