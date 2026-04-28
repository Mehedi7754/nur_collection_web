"use client";

import { useCart, type CartItem } from "@/hooks/useCart";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ChevronRight, ArrowRight, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-24 px-6 bg-white min-h-screen flex flex-col items-center justify-center">
        <div className="w-28 h-28 bg-gray-50 rounded-full flex items-center justify-center mb-8 border border-gray-100">
          <ShoppingBag className="text-gray-300" size={48} />
        </div>
        <h2 className="text-3xl font-black text-black mb-4 uppercase tracking-tight">Your cart is empty</h2>
        <p className="text-gray-400 text-sm mb-10 max-w-xs text-center font-medium">Looks like you haven't added anything to your cart yet.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-3 bg-black text-white px-10 py-4 text-xs font-black uppercase tracking-[0.2em] rounded-xl hover:bg-gray-800 transition-all active:scale-95 shadow-lg"
        >
          Start Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-36 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 text-[10px] text-gray-400 uppercase tracking-[0.3em] font-black mb-4">
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
              <div className="w-1 h-1 bg-gray-300 rounded-full" />
              <span className="text-black">Shopping Cart</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-black tracking-tighter uppercase">Your Cart</h1>
          </div>
          <p className="text-gray-400 text-xs font-black uppercase tracking-widest">{cartCount} {cartCount === 1 ? "Item" : "Items"}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="space-y-0 divide-y divide-gray-100">
              <AnimatePresence>
                {cart.map((item: CartItem) => (
                  <motion.div
                    key={`${item._id}-${item.size}-${item.color}`}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="flex gap-6 py-8 group"
                  >
                    <Link href={`/product/${item.slug}`} className="relative w-28 h-36 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100 group-hover:border-gray-200 transition-all">
                      <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="112px" />
                    </Link>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <Link href={`/product/${item.slug}`}>
                          <h3 className="text-sm font-black text-black uppercase tracking-tight mb-1 hover:text-gray-600 transition-colors">{item.name}</h3>
                        </Link>
                        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                          {item.size && <span>Size: {item.size}</span>}
                          {item.color && <span>Color: {item.color}</span>}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1, item.size, item.color)}
                            disabled={item.quantity <= 1}
                            className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-50 transition-colors disabled:opacity-30"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-10 text-center text-sm font-black text-black">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1, item.size, item.color)}
                            className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-50 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="text-base font-black text-black tracking-tight">৳{item.price * item.quantity}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item._id, item.size, item.color)}
                      className="self-start mt-2 w-9 h-9 rounded-lg border border-gray-100 flex items-center justify-center text-gray-300 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="w-full lg:w-[400px]">
            <div className="bg-gray-50 border border-gray-100 p-8 lg:p-10 rounded-3xl sticky top-36">
              <h3 className="text-xs font-black tracking-[0.3em] uppercase mb-8 text-gray-400">Order Summary</h3>

              <div className="space-y-4 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Subtotal ({cartCount} items)</span>
                  <span className="text-black font-black">৳{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Shipping</span>
                  <span className="text-black font-bold">৳80</span>
                </div>
              </div>

              <div className="flex justify-between pt-6 mb-8">
                <span className="text-gray-600 text-sm font-black uppercase tracking-widest">Total</span>
                <span className="text-2xl font-black text-black tracking-tighter">৳{cartTotal + 80}</span>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-black text-white h-16 font-black uppercase tracking-[0.2em] text-xs hover:bg-gray-800 transition-all flex items-center justify-center gap-3 rounded-xl shadow-lg active:scale-95"
              >
                Proceed to Checkout <ChevronRight size={16} />
              </Link>

              <div className="mt-6 flex items-center gap-3 justify-center text-gray-400">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Secure Checkout</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
