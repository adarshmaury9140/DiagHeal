import Link from "next/link";

export default function DashboardHome() {
  return (
    <main className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-poppins font-semibold text-black mb-2">Health Overview</h1>
        <p className="text-gray-600 font-barlow tracking-wide">Select a health module to begin your analysis.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* --- ACTIVE Module: LIVER --- */}
        <Link href="/analyze/liver" className="group relative bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2.5rem] p-8 shadow-lg hover:shadow-cyan-200/50 transition-all duration-300 hover:-translate-y-2 cursor-pointer">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-24 h-24 text-cyan-600" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-1.07 3.97-2.9 5.4z" /></svg>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center mb-6 text-cyan-700">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h3 className="text-2xl font-poppins font-bold text-gray-900 mb-2">Liver Scan</h3>
          <p className="text-sm text-gray-500 font-barlow leading-relaxed mb-6">Analyze LFT reports to detect early signs of fatty liver or cirrhosis.</p>
          <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm tracking-wide group-hover:gap-4 transition-all">
            START ANALYSIS <span>→</span>
          </div>
        </Link>

        {/* --- LOCKED MODULE: KIDNEY --- */}
        <div className="relative bg-gray-50/50 border border-white/40 rounded-[2.5rem] p-8 opacity-80 cursor-not-allowed overflow-hidden">
          <div className="absolute inset-0 bg-gray-200/10 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mb-2">
              <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <span className="text-xs font-bold text-gray-500 font-barlow tracking-widest uppercase">Coming Soon</span>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-gray-200 flex items-center justify-center mb-6 text-gray-400">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
          </div>
          <h3 className="text-2xl font-poppins font-bold text-gray-400 mb-2">Kidney Care</h3>
          <p className="text-sm text-gray-400 font-barlow leading-relaxed mb-6">KFT analysis for creatinine and urea levels.</p>
        </div>

      </div>
    </main>
  );
}