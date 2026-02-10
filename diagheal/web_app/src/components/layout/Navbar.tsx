"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // TEMP AUTH STATE
  const isLoggedIn = true;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  const handleProtectedNav = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isLoggedIn) {
      // Redirects to Dashboard Home (Organ Selection Screen)
      router.push("/analyze");
    } else {
      router.push("/login");
    }
  };

  /* New: Ref for click outside */
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /* Handle click outside to close dropdown */
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/70 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}>
      <div className="flex items-center justify-between px-6 max-w-7xl mx-auto">

        <Link href="/">
          <Image src="/assets/logo.png" alt="DiagHeal" width={110} height={35} className="object-contain cursor-pointer" priority />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 font-barlow tracking-widest text-neutral-950 text-xs md:text-sm font-bold">

          <Link href="/" className={`relative group transition-colors duration-300 ${isActive("/") ? "text-cyan-700" : "hover:text-cyan-700"}`}>
            HOME
            <span className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-700 transition-all duration-300 ${isActive("/") ? "w-full" : "w-0 group-hover:w-full"}`} />
          </Link>

          <a href="/analyze" onClick={handleProtectedNav} className={`cursor-pointer relative group transition-colors duration-300 ${isActive("/analyze") ? "text-cyan-700" : "hover:text-cyan-700"}`}>
            ANALYZE
            <span className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-700 transition-all duration-300 ${isActive("/analyze") ? "w-full" : "w-0 group-hover:w-full"}`} />
          </a>

          <Link href="/about" className={`relative group transition-colors duration-300 ${isActive("/about") ? "text-cyan-700" : "hover:text-cyan-700"}`}>
            ABOUT
            <span className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-700 transition-all duration-300 ${isActive("/about") ? "w-full" : "w-0 group-hover:w-full"}`} />
          </Link>

          <Link href="/contact" className={`relative group transition-colors duration-300 ${isActive("/contact") ? "text-cyan-700" : "hover:text-cyan-700"}`}>
            CONTACT
            <span className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-700 transition-all duration-300 ${isActive("/contact") ? "w-full" : "w-0 group-hover:w-full"}`} />
          </Link>

        </div>

        <div className="flex items-center gap-5 font-barlow tracking-widest font-bold text-sm">
          {isLoggedIn ? (
            <div className="relative" ref={profileRef}>
              <div
                onClick={() => setProfileOpen(!profileOpen)}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 border-2 border-white shadow-md flex items-center justify-center text-white cursor-pointer hover:scale-105 transition"
              >
                <span className="font-poppins font-bold text-sm">AD</span>
              </div>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-white/90 backdrop-blur-xl border border-white rounded-2xl shadow-xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Signed in as</p>
                    <p className="text-sm font-bold text-gray-800 truncate">adarsh@example.com</p>
                  </div>
                  <Link href="/dashboard" className="block px-4 py-3 text-sm text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 transition" onClick={() => setProfileOpen(false)}>
                    Go to Dashboard
                  </Link>
                  <div className="border-t border-gray-100 mt-1">
                    <button className="block w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition" onClick={() => setProfileOpen(false)}>
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="hidden md:block text-black hover:text-cyan-700 transition">LOGIN</Link>
              <Link
                href="/signup"
                className={`px-6 py-2 border-2 border-black rounded-full transition-all duration-300 ${scrolled ? "hover:bg-cyan-600 hover:border-cyan-600 hover:text-white" : "hover:bg-black hover:text-white"
                  }`}
              >
                SIGN UP
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}