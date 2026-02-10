import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import StatsCard from "@/components/features/StatsCard";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#f2f2eb]">

      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal-400 blur-[100px] opacity-30 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-600 blur-[120px] opacity-25 translate-x-1/4 translate-y-1/4 pointer-events-none" />

      {/* --- HERO SECTION --- */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-36 md:pt-44 flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-[60%] space-y-6 relative z-20">
          <p className="text-gray-600 font-poppins tracking-[2px] uppercase text-xs font-semibold pl-1">
            AI-powered health insights for better living.
          </p>
          <h1 className="text-5xl md:text-8xl font-poppins text-black leading-[1.1] font-normal">
            Understand <br /> Your Health <br /> Better
          </h1>
          <p className="w-full max-w-2xl text-gray-500 font-poppins text-base leading-relaxed tracking-wide pl-1">
            DiagHeal uses AI to analyze liver and kidney reports, predict health risks, and help you track your progress over time.
          </p>
          <div className="flex flex-wrap gap-4 pt-4 relative z-30">
            <Link href="/analyze">
              <Button variant="primary">Check Your Report</Button>
            </Link>
            <Link href="/trial">
              <Button variant="outline">Get Your Free Trial</Button>
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="lg:w-1/2 relative mt-10 lg:mt-0 flex justify-center lg:justify-end">
          <div className="relative w-[400px] h-[450px] md:w-[450px] md:h-[500px] flex justify-center items-center">
            <div className="absolute inset-0 bg-white/60 backdrop-blur-3xl z-0 scale-35 rotate-[12deg]"
              style={{ borderRadius: "40% 40% 70% 30% / 60% 40% 60% 30%" }} />
            <Image src="/assets/hero-image.png" alt="Medical Analysis" fill className="object-contain z-10 relative drop-shadow-2xl" priority />
          </div>
        </div>
      </section>

      {/* Stats Card */}
      <StatsCard />

      {/* --- NEW SECTION: HOW IT WORKS --- */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-poppins font-semibold text-black mb-4">How DiagHeal Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-barlow">Get detailed health insights in just 3 simple steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white/40 backdrop-blur-lg border border-white/50 p-8 rounded-[2.5rem] hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-700 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            </div>
            <h3 className="text-xl font-bold font-poppins mb-2">1. Upload Report</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Simply drag & drop your PDF or image report. We support Liver (LFT) and Kidney (KFT) tests.</p>
          </div>

          {/* Step 2 */}
          <div className="bg-white/40 backdrop-blur-lg border border-white/50 p-8 rounded-[2.5rem] hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-700 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="text-xl font-bold font-poppins mb-2">2. AI Analysis</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Our advanced AI scans your values, compares them with medical standards, and detects anomalies.</p>
          </div>

          {/* Step 3 */}
          <div className="bg-white/40 backdrop-blur-lg border border-white/50 p-8 rounded-[2.5rem] hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-xl font-bold font-poppins mb-2">3. Get Results</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Receive a comprehensive health score, risk prediction, and recommendations for next steps.</p>
          </div>
        </div>
      </section>

      {/* --- FOOTER (Minimal) --- */}
      <footer className="bg-white/80 py-12 border-t border-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Image src="/assets/logo.png" alt="DiagHeal" width={100} height={30} className="object-contain opacity-80" />
            <span className="text-gray-400 text-sm">© 2026 DiagHeal Inc.</span>
          </div>
          <div className="flex gap-8 text-sm font-bold text-gray-500 tracking-widest uppercase">
            <Link href="#" className="hover:text-cyan-600">Privacy</Link>
            <Link href="#" className="hover:text-cyan-600">Terms</Link>
            <Link href="#" className="hover:text-cyan-600">Support</Link>
          </div>
        </div>
      </footer>

    </main>
  );
}