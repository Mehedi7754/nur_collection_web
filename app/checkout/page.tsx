"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, type CartItem } from "@/hooks/useCart";
import { motion } from "framer-motion";
import { ChevronLeft, ShoppingBag, CreditCard, Truck, MapPin, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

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
          shippingPrice: 10,
          totalPrice: cartTotal + 10,
        }),
      });

      if (!res.ok) throw new Error("Failed to place order");

      setOrderComplete(true);
      clearCart();
      setTimeout(() => {
        router.push("/orders");
      }, 3000);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="pt-40 pb-24 px-6 bg-black min-h-screen text-center">
        <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tighter">Your cart is empty</h2>
        <Link href="/shop" className="btn-outline text-xs tracking-widest uppercase">Go to Shop</Link>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="pt-40 pb-24 px-6 bg-black min-h-screen text-center flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/5 border border-white/10 p-12 max-w-lg"
        >
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="text-black" size={40} />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-4 uppercase">ORDER PLACED!</h1>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Thank you for shopping with NUR COLLECTION. Your order has been received and is currently being processed.
          </p>
          <p className="text-primary font-bold text-xs tracking-[0.2em] uppercase animate-pulse">
            Redirecting to your orders...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Link href="/shop" className="text-gray-500 hover:text-white transition-colors text-xs flex items-center gap-2 uppercase tracking-widest font-bold">
            <ChevronLeft size={14} /> Back to Shop
          </Link>
          <h1 className="text-4xl lg:text-7xl font-black text-white tracking-tighter mt-6">CHECKOUT</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-12">
              <section>
                <h3 className="text-xl font-black text-white tracking-tighter mb-8 flex items-center gap-3">
                  <MapPin size={20} className="text-primary" /> SHIPPING INFORMATION
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2 block">Full Name</label>
                    <input
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 h-14 outline-none focus:border-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2 block">Shipping Address</label>
                    <input
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 h-14 outline-none focus:border-primary transition-colors"
                      placeholder="123 Fashion Street"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2 block">City</label>
                    <input
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 h-14 outline-none focus:border-primary transition-colors"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2 block">Postal Code</label>
                    <input
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 h-14 outline-none focus:border-primary transition-colors"
                      placeholder="10001"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2 block">Country</label>
                    <input
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 text-white px-4 h-14 outline-none focus:border-primary transition-colors"
                      placeholder="United States"
                    />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-black text-white tracking-tighter mb-8 flex items-center gap-3">
                  <CreditCard size={20} className="text-primary" /> PAYMENT METHOD
                </h3>
                <div className="bg-white/5 border border-primary p-6 flex items-center justify-between">
                  <div>
                    <span className="text-white font-bold block mb-1">Cash on Delivery</span>
                    <span className="text-gray-500 text-xs">Pay when you receive the package</span>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                    <div className="w-3 h-3 bg-primary rounded-full" />
                  </div>
                </div>
              </section>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black h-16 font-black uppercase tracking-[0.2em] hover:bg-primary transition-all flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : "PLACE ORDER"}
              </button>
            </form>
          </div>

          <aside className="w-full lg:w-[400px]">
            <div className="bg-white/5 border border-white/10 p-10 sticky top-24">
              <h3 className="text-sm font-black tracking-widest uppercase mb-8 border-b border-white/10 pb-4 text-white">Order Summary</h3>
              <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                {cart.map((item: CartItem) => (
                  <div key={`${item._id}-${item.size}`} className="flex gap-4">
                    <div className="relative w-16 h-20 bg-gray-900 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white text-[10px] font-bold uppercase mb-1">{item.name}</h4>
                      <p className="text-gray-500 text-[10px] uppercase">{item.size} x {item.quantity}</p>
                      <span className="text-white text-xs font-black">${item.price * item.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between text-xs uppercase tracking-widest text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-white">${cartTotal}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-gray-500">
                  <span>Shipping</span>
                  <span className="text-white">$10</span>
                </div>
                <div className="flex justify-between pt-4 text-xl font-black tracking-tighter text-white">
                  <span>TOTAL</span>
                  <span>${cartTotal + 10}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
