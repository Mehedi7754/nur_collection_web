"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-black border-l border-white/10 z-[110] flex flex-col"
          >
            <div className="p-8 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} className="text-primary" />
                <h2 className="text-xl font-black text-white tracking-tighter">YOUR CART ({cartCount})</h2>
              </div>
              <button onClick={onClose} className="text-white hover:text-primary transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag size={64} className="text-gray-800 mb-6" />
                  <h3 className="text-white font-bold mb-2">Your cart is empty</h3>
                  <p className="text-gray-500 text-sm mb-8">Ready to start shopping for the next level?</p>
                  <Link
                    href="/shop"
                    onClick={onClose}
                    className="btn-outline text-xs tracking-widest"
                  >
                    BROWSE SHOP
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item._id}-${item.size}-${item.color}`} className="flex gap-6 group">
                    <div className="relative w-24 aspect-[3/4] bg-gray-900 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <Link href={`/product/${item.slug}`} onClick={onClose} className="text-white font-bold text-sm hover:text-primary transition-colors">
                          {item.name}
                        </Link>
                        <button 
                          onClick={() => removeFromCart(item._id, item.size, item.color)}
                          className="text-gray-600 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-4">
                        {item.size && `Size: ${item.size}`} {item.color && `| Color: ${item.color}`}
                      </p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-3 py-1">
                          <button onClick={() => updateQuantity(item._id, item.quantity - 1, item.size, item.color)} className="text-white"><Minus size={12} /></button>
                          <span className="text-white text-xs font-bold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item._id, item.quantity + 1, item.size, item.color)} className="text-white"><Plus size={12} /></button>
                        </div>
                        <span className="text-white font-black text-sm">${item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-white/10 bg-white/5">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-400 text-sm uppercase tracking-widest">Subtotal</span>
                  <span className="text-white text-2xl font-black">${cartTotal}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="w-full bg-white text-black h-14 font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary transition-all group"
                >
                  Checkout
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="text-gray-500 text-[10px] text-center mt-4 tracking-wider uppercase">
                  Shipping and taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
