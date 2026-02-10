"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: "grid" },
    { name: "Analyze Report", path: "/analyze", icon: "activity" },
    { name: "History", path: "/dashboard/history", icon: "clock" },
    { name: "Find Doctors", path: "/dashboard/doctors", icon: "map" },
    { name: "Settings", path: "/dashboard/settings", icon: "settings" },
  ];

  const isActive = (path: string) => pathname === path || pathname.startsWith(path);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white/60 backdrop-blur-xl border-r border-white/40 shadow-xl z-50 hidden lg:flex flex-col">

      {/* Logo Area */}
      <div className="p-8">
        <Image src="/assets/logo.png" alt="DiagHeal" width={110} height={35} className="object-contain" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${isActive(item.path)
                ? "bg-cyan-600 text-white shadow-lg shadow-cyan-200"
                : "text-gray-600 hover:bg-white/50 hover:text-cyan-700"
              }`}
          >
            {/* Simple SVG Icons based on name */}
            <span className={isActive(item.path) ? "text-white" : "text-gray-400 group-hover:text-cyan-600"}>
              {/* (Icons are simplified for code brevity - you can use Lucide-React later) */}
              {item.icon === "grid" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>}
              {item.icon === "activity" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              {item.icon === "clock" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              {item.icon === "map" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
              {item.icon === "settings" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
            </span>
            <span className="font-barlow font-semibold tracking-wide text-sm">{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* User Mini Profile */}
      <div className="p-6">
        <div className="flex items-center gap-3 p-3 bg-white/50 rounded-xl border border-white">
          <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-800 font-bold">AD</div>
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900 font-poppins">Adarsh</p>
            <p className="text-xs text-gray-500">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}