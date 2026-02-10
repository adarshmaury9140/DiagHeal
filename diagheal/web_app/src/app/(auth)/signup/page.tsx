"use client";
import Link from "next/link";
import Button from "@/components/ui/Button";
import GoogleButton from "@/components/ui/GoogleButton";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

export default function SignupPage() {
  return (
    <main className="relative h-screen w-full flex items-center pt-12 justify-center overflow-hidden bg-[#f2f2eb]">
      
      {/* --- BACKGROUND BLOBS --- */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-400 blur-[120px] opacity-30 rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-600 blur-[150px] opacity-20 rounded-full pointer-events-none" />

      {/* --- GLASS CARD --- */}
      <div className="relative z-10 w-full max-w-md p-6 md:p-10 bg-white/40 backdrop-blur-xl border border-white/60 rounded-[2.5rem] shadow-2xl mx-4">
        
        <div className="text-center mb-6">
          <h2 className="text-3xl font-poppins font-semibold text-black mb-1">Create Account</h2>
          <p className="text-gray-600 font-barlow text-sm tracking-wide">Join DiagHeal for AI-powered health insights.</p>
        </div>

        <form className="space-y-4">
          
          {/* Full Name */}
          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Full Name"
              className="w-full pl-11 pr-5 py-3 bg-white/60 border border-white rounded-full text-neutral-800 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-poppins text-sm"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="email" 
              placeholder="Email"
              className="w-full pl-11 pr-5 py-3 bg-white/60 border border-white rounded-full text-neutral-800 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-poppins text-sm"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="password" 
              placeholder="Password"
              className="w-full pl-11 pr-5 py-3 bg-white/60 border border-white rounded-full text-neutral-800 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-poppins text-sm"
            />
          </div>

          {/* Sign Up Button */}
          <Button variant="primary" className="w-full py-3 text-base shadow-lg mt-2">
            Create Account
          </Button>

        </form>

        {/* Divider */}
        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-neutral-400/30"></div>
          <span className="flex-shrink mx-4 text-gray-500 text-[10px] font-barlow tracking-widest uppercase">Or Join With</span>
          <div className="flex-grow border-t border-neutral-400/30"></div>
        </div>

        {/* Google Button */}
        <GoogleButton text="Sign up with Google" />

        <p className="text-center mt-5 text-sm text-gray-600 font-barlow">
          Already have an account?{" "}
          <Link href="/login" className="text-cyan-700 font-bold hover:underline">
            Log In
          </Link>
        </p>

      </div>
    </main>
  );
}
