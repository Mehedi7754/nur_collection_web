"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, type CartItem } from "@/hooks/useCart";
import { motion } from "framer-motion";
import { ChevronLeft, ShoppingBag, CreditCard, Truck, Loader2, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [orderComplete, setOrderComplete] = useState(false);

  const shippingPrice = 80;

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (!data.user) {
          router.push(`/login?returnUrl=/checkout`);
        } else {
          setCheckingAuth(false);
        }
      } catch {
        router.push("/login");
      }
    }
    checkAuth();
  }, [router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderItems: cart,
          shippingAddress: formData,
          paymentMethod: "Cash on Delivery",
          itemsPrice: cartTotal,
          shippingPrice,
          totalPrice: cartTotal + shippingPrice,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to place order");

      setOrderComplete(true);
      clearCart();
      setTimeout(() => {
        router.push("/orders");
      }, 3000);
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="pt-40 pb-24 px-6 bg-white min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-black" size={48} />
      </div>
    );
  }

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="pt-40 pb-24 px-6 bg-white min-h-screen text-center flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8 border border-gray-100">
          <ShoppingBag className="text-gray-300" size={40} />
        </div>
        <h2 className="text-3xl font-black text-black mb-6 uppercase tracking-tighter">Your cart is empty</h2>
        <Link href="/shop" className="group flex items-center gap-3 text-xs font-black text-black uppercase tracking-[0.3em] hover:gap-6 transition-all">
          Start Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="pt-40 pb-24 px-6 bg-white min-h-screen text-center flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gray-50 border border-gray-100 p-12 lg:p-20 max-w-2xl rounded-3xl shadow-lg"
        >
          <div className="w-24 h-24 bg-black rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-lg">
            <ShieldCheck className="text-white" size={48} />
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-black tracking-tighter mb-6 uppercase">Order Confirmed!</h1>
          <p className="text-gray-500 mb-12 leading-relaxed text-base font-medium">
            Thank you for choosing NUR COLLECTION. Your premium items are now being prepared for shipment.
          </p>
          <div className="flex flex-col items-center gap-4">
             <div className="w-48 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full bg-black"
                />
             </div>
             <p className="text-gray-400 font-black text-[10px] tracking-[0.4em] uppercase">Redirecting to orders</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-36 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <Link href="/cart" className="group text-gray-400 hover:text-black transition-colors text-[10px] flex items-center gap-2 uppercase tracking-widest font-black">
            <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-black transition-colors">
              <ChevronLeft size={14} />
            </div>
            Back to Cart
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mt-8">
            <h1 className="text-4xl lg:text-6xl font-black text-black tracking-tighter uppercase">Checkout</h1>
            <div className="flex items-center gap-4 text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">
               <span className="text-black">Shipping</span>
               <div className="w-12 h-px bg-gray-200" />
               <span>Payment</span>
               <div className="w-12 h-px bg-gray-200" />
               <span>Confirmation</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-10">
              <section className="bg-gray-50 border border-gray-100 p-8 lg:p-10 rounded-3xl">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                      <Truck className="text-white" size={18} />
                   </div>
                   <h3 className="text-lg font-black text-black tracking-tight uppercase">Shipping Details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest font-black ml-1">Full Name</label>
                    <input
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 text-black px-5 h-14 outline-none focus:border-black transition-all rounded-xl text-sm"
                      placeholder="Receiver's Name"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest font-black ml-1">Shipping Address</label>
                    <input
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 text-black px-5 h-14 outline-none focus:border-black transition-all rounded-xl text-sm"
                      placeholder="House, Street, Area"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest font-black ml-1">City</label>
                    <input
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 text-black px-5 h-14 outline-none focus:border-black transition-all rounded-xl text-sm"
                      placeholder="Dhaka"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest font-black ml-1">Postal Code</label>
                    <input
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 text-black px-5 h-14 outline-none focus:border-black transition-all rounded-xl text-sm"
                      placeholder="1200"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest font-black ml-1">Country</label>
                    <input
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-gray-200 text-black px-5 h-14 outline-none focus:border-black transition-all rounded-xl text-sm"
                      placeholder="Bangladesh"
                    />
                  </div>
                </div>
              </section>

              <section className="bg-gray-50 border border-gray-100 p-8 lg:p-10 rounded-3xl">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                      <CreditCard className="text-white" size={18} />
                   </div>
                   <h3 className="text-lg font-black text-black tracking-tight uppercase">Payment Method</h3>
                </div>

                <div className="bg-white border-2 border-black p-6 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                       <ShoppingBag className="text-white" size={18} />
                    </div>
                    <div>
                      <span className="text-black font-black text-sm block mb-0.5">Cash on Delivery</span>
                      <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Pay upon safe arrival</span>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-black rounded-full" />
                  </div>
                </div>
              </section>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white h-16 font-black uppercase tracking-[0.2em] text-xs hover:bg-gray-800 transition-all flex items-center justify-center gap-4 rounded-xl shadow-lg active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : (
                  <>
                    COMPLETE PURCHASE <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>

          <aside className="w-full lg:w-[400px]">
            <div className="bg-gray-50 border border-gray-100 p-8 lg:p-10 rounded-3xl sticky top-36">
              <h3 className="text-xs font-black tracking-[0.3em] uppercase mb-8 text-gray-400 flex items-center gap-3">
                 <ShoppingBag size={14} /> Bag Summary
              </h3>

              <div className="space-y-6 mb-8 max-h-[350px] overflow-y-auto pr-2">
                {cart.map((item: CartItem) => (
                  <div key={`${item._id}-${item.size}-${item.color}`} className="flex gap-4 group">
                    <div className="relative w-16 h-20 bg-white overflow-hidden flex-shrink-0 rounded-xl border border-gray-100">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="flex-1 py-0.5 flex flex-col justify-between">
                      <div>
                        <h4 className="text-black text-[10px] font-black uppercase tracking-wider mb-1 leading-tight">{item.name}</h4>
                        <div className="flex items-center gap-2">
                           {item.size && <span className="text-gray-400 text-[9px] uppercase font-bold">{item.size}</span>}
                           <span className="text-gray-400 text-[9px] uppercase font-bold">Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="text-black text-xs font-black tracking-tight">৳{item.price * item.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-medium">Subtotal</span>
                  <span className="text-black font-bold">৳{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-medium">Shipping</span>
                  <span className="text-black font-bold">৳{shippingPrice}</span>
                </div>
                <div className="flex justify-between pt-4 mt-2 border-t border-gray-200">
                  <span className="text-gray-500 text-xs font-black uppercase tracking-widest">Total</span>
                  <span className="text-2xl font-black text-black tracking-tighter leading-none">৳{cartTotal + shippingPrice}</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-white rounded-xl flex items-center gap-3 border border-gray-100">
                 <ShieldCheck className="text-gray-400" size={20} />
                 <div>
                    <p className="text-black text-[10px] font-black uppercase tracking-widest">Secure Transaction</p>
                    <p className="text-gray-400 text-[8px] uppercase tracking-widest font-bold">Encrypted checkout</p>
                 </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
