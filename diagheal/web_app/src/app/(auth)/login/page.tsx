"use client";
import Link from "next/link";
import Button from "@/components/ui/Button";
import GoogleButton from "@/components/ui/GoogleButton";
import { FaEnvelope, FaLock } from "react-icons/fa";

export default function LoginPage() {
  return (
    <main className="relative h-screen w-full pt-12 flex items-center justify-center overflow-hidden bg-[#f2f2eb]">
      
      {/* --- BACKGROUND BLOBS --- */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-400 blur-[120px] opacity-30 rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600 blur-[150px] opacity-20 rounded-full pointer-events-none" />

      {/* --- GLASS CARD --- */}
      <div className="relative z-10 w-full max-w-md p-6 md:p-10 bg-white/40 backdrop-blur-xl border border-white/60 rounded-[2.5rem] shadow-2xl mx-4">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-poppins font-semibold text-black mb-1">Welcome Back</h2>
          <p className="text-gray-600 font-barlow text-sm tracking-wide">Enter your details to access reports.</p>
        </div>

        {/* Form */}
        <form className="space-y-4">
          
          {/* Email Input */}
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="email" 
              placeholder="Email"
              className="w-full pl-11 pr-5 py-3 bg-white/60 border border-white rounded-full text-neutral-800 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-poppins text-sm"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <FaLock className="absolute left-4 top-6 -translate-y-1/2 text-gray-500" />
            <input 
              type="password" 
              placeholder="Password"
              className="w-full pl-11 pr-5 py-3 bg-white/60 border border-white rounded-full text-neutral-800 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-poppins text-sm"
            />
            <div className="text-right mt-1 pr-3">
              <Link href="#" className="text-xs font-semibold text-cyan-700 hover:text-cyan-900 transition">
                Forgot?
              </Link>
            </div>
          </div>

          {/* Login Button */}
          <Button variant="primary" className="w-full py-3 text-base shadow-lg mt-2">
            Sign In
          </Button>
        </form>

        {/* Divider */}
        <div className="relative flex py-6 items-center">
          <div className="flex-grow border-t border-neutral-400/30"></div>
          <span className="flex-shrink mx-4 text-gray-500 text-[10px] font-barlow tracking-widest uppercase">Or Continue With</span>
          <div className="flex-grow border-t border-neutral-400/30"></div>
        </div>

        {/* Google Button */}
        <GoogleButton text="Sign in with Google" />

        {/* Footer Link */}
        <p className="text-center mt-6 text-sm text-gray-600 font-barlow">
          Don't have an account?{" "}
          <Link href="/signup" className="text-cyan-700 font-bold hover:underline">
            Sign Up
          </Link>
        </p>

      </div>
    </main>
  );
}
