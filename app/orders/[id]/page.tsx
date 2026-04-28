"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ChevronLeft, MapPin, CreditCard, ShoppingBag, Truck, ShieldCheck } from "lucide-react";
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

  if (loading) return (
    <div className="pt-40 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 animate-pulse space-y-6">
        <div className="h-8 bg-gray-100 rounded-lg w-40" />
        <div className="h-16 bg-gray-100 rounded-xl w-80" />
        <div className="h-64 bg-gray-50 rounded-3xl" />
      </div>
    </div>
  );
  if (!order) return <div className="pt-40 pb-24 text-center bg-white min-h-screen text-gray-400 font-black uppercase tracking-widest">Order not found</div>;

  return (
    <div className="pt-36 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Link href="/orders" className="group text-gray-400 hover:text-black transition-colors text-[10px] flex items-center gap-2 uppercase tracking-widest font-black mb-10">
          <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-black transition-colors">
            <ChevronLeft size={14} />
          </div>
          Back to Orders
        </Link>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-14 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${
                order.status === 'delivered' ? 'bg-green-50 text-green-600 border border-green-100' :
                order.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-100' :
                'bg-blue-50 text-blue-600 border border-blue-100'
              }`}>
                 <div className={`w-1.5 h-1.5 rounded-full ${
                   order.status === 'delivered' ? 'bg-green-500' :
                   order.status === 'pending' ? 'bg-yellow-500' : 'bg-blue-500'
                 }`} />
                 {order.status}
              </div>
              <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
                {new Date(order.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-black tracking-tighter uppercase">Order Details</h1>
            <p className="text-gray-400 font-bold mt-3 text-xs uppercase tracking-widest">Ref: #{order._id.slice(-8).toUpperCase()}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-gray-50 border border-gray-100 p-8 lg:p-10 rounded-3xl">
              <div className="flex items-center gap-3 mb-8">
                 <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                    <ShoppingBag className="text-white" size={18} />
                 </div>
                 <h3 className="text-lg font-black text-black tracking-tight uppercase">Order Items</h3>
              </div>

              <div className="space-y-6">
                {order.orderItems.map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-5 group py-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="relative w-20 h-24 bg-white rounded-xl overflow-hidden border border-gray-100 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-black font-black text-sm tracking-tight mb-1 uppercase">{item.name}</h4>
                        <div className="flex items-center gap-3">
                           {item.size && <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest bg-white px-2 py-0.5 rounded border border-gray-100">{item.size}</span>}
                           {item.color && <span className="text-gray-400 text-[10px] font-bold uppercase">{item.color}</span>}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-gray-400 text-xs font-bold">{item.quantity} × ৳{item.price}</span>
                        <span className="text-black text-base font-black tracking-tighter">৳{item.quantity * item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 border border-gray-100 p-8 rounded-2xl">
                <div className="flex items-center gap-2 mb-6">
                   <MapPin size={14} className="text-gray-400" />
                   <h3 className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase">Shipping Address</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-black font-black text-sm uppercase">{order.shippingAddress.fullName}</p>
                  <p className="text-gray-500 text-sm font-medium">{order.shippingAddress.address}</p>
                  <p className="text-gray-500 text-sm font-medium">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">{order.shippingAddress.country}</p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-100 p-8 rounded-2xl">
                <div className="flex items-center gap-2 mb-6">
                   <CreditCard size={14} className="text-gray-400" />
                   <h3 className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase">Payment</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-black font-black text-sm uppercase">{order.paymentMethod}</p>
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-black text-[10px] uppercase tracking-widest ${order.isPaid ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-yellow-50 text-yellow-600 border border-yellow-100'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-yellow-500'}`} />
                    {order.isPaid ? 'Paid' : 'Pending'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="bg-gray-50 border border-gray-100 p-8 lg:p-10 rounded-3xl sticky top-36">
              <h3 className="text-[10px] font-black tracking-[0.3em] uppercase mb-8 text-gray-400 pb-5 border-b border-gray-200">Order Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-medium">Subtotal</span>
                  <span className="text-black font-bold">৳{order.itemsPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-medium">Shipping</span>
                  <span className="text-black font-bold">৳{order.shippingPrice}</span>
                </div>
                <div className="flex justify-between pt-5 mt-3 border-t border-gray-200">
                  <span className="text-gray-500 text-xs font-black uppercase tracking-widest">Total</span>
                  <span className="text-2xl font-black text-black tracking-tighter leading-none">৳{order.totalPrice}</span>
                </div>
              </div>

              <div className="mt-8 p-5 bg-white rounded-2xl flex items-center gap-3 border border-gray-100">
                 <Truck className="text-gray-400" size={20} />
                 <div>
                    <p className="text-black text-[10px] font-black uppercase tracking-widest">Expected Delivery</p>
                    <p className="text-gray-400 text-[9px] uppercase tracking-widest font-bold">3-5 Business Days</p>
                 </div>
              </div>

              <div className="mt-4 p-5 bg-white rounded-2xl flex items-center gap-3 border border-gray-100">
                 <ShieldCheck className="text-gray-400" size={20} />
                 <div>
                    <p className="text-black text-[10px] font-black uppercase tracking-widest">Quality Guarantee</p>
                    <p className="text-gray-400 text-[9px] uppercase tracking-widest font-bold">100% authentic products</p>
                 </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
