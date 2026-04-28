"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, Loader2, ArrowRight, ShieldCheck } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push(returnUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-36 pb-24 px-6 bg-white min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
             <Lock className="text-white" size={28} />
          </div>
          <h1 className="text-3xl lg:text-4xl font-black text-black tracking-tighter mb-2 uppercase">Welcome Back</h1>
          <p className="text-gray-400 text-xs tracking-[0.2em] uppercase font-bold">Sign in to your account</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-50 border border-red-100 text-red-500 text-xs p-4 mb-6 text-center font-bold rounded-xl"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black ml-1 block">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-black pl-12 pr-4 h-14 outline-none focus:border-black focus:bg-white transition-all rounded-xl text-sm"
                placeholder="name@example.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black ml-1 block">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-black pl-12 pr-4 h-14 outline-none focus:border-black focus:bg-white transition-all rounded-xl text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex justify-end">
             <Link href="#" className="text-[10px] font-black text-gray-400 hover:text-black uppercase tracking-widest transition-colors">Forgot Password?</Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white h-14 font-black uppercase tracking-[0.2em] text-xs hover:bg-gray-800 transition-all flex items-center justify-center gap-3 rounded-xl shadow-lg active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : (
              <>
                Sign In <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3">New to NUR COLLECTION?</p>
          <Link
            href="/register"
            className="text-black hover:text-gray-600 font-black tracking-[0.2em] uppercase text-[10px] flex items-center justify-center gap-2 group"
          >
            Create an Account
            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
              <ArrowRight size={12} />
            </span>
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-gray-300">
          <ShieldCheck size={14} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Secure & Encrypted Login</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="bg-white min-h-screen pt-40 text-center text-gray-400 font-bold uppercase tracking-widest text-sm">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
