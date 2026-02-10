"use client";
import { useState, useRef } from "react";
import Button from "@/components/ui/Button";

export default function LiverAnalyzePage() {
  const [activeTab, setActiveTab] = useState<"new" | "compare">("new");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <main className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
      <header className="mb-10 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-poppins font-semibold text-black mb-2">Liver Analysis</h1>
        <p className="text-gray-600 font-barlow tracking-wide">Upload your reports to get AI-powered insights.</p>
      </header>

      {/* Toggle Switch */}
      <div className="flex justify-center md:justify-start mb-8">
        <div className="flex gap-1 bg-gray-100 p-1 rounded-full w-fit">
          <button
            onClick={() => setActiveTab("new")}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === "new" ? "bg-white text-cyan-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
          >
            New Diagnosis
          </button>
          <button
            onClick={() => setActiveTab("compare")}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === "compare" ? "bg-white text-cyan-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
          >
            Track History
          </button>
        </div>
      </div>

      {/* Conditional Rendering */}
      {activeTab === "new" ? (
        <div className="animate-in fade-in zoom-in-95 duration-300">

          <div
            className={`relative bg-white/60 backdrop-blur-xl border-2 border-dashed rounded-[2.5rem] p-12 text-center transition-all duration-300 ${dragActive ? "border-cyan-500 bg-cyan-50/50 scale-[1.02]" : "border-gray-300 hover:border-cyan-300 hover:bg-white/80"
              }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              onChange={handleChange}
              accept="image/*,application/pdf"
            />

            {!fileName ? (
              <>
                <div className="w-20 h-20 bg-cyan-100/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>

                <h3 className="text-xl font-poppins font-bold text-gray-900 mb-2">Drag & Drop your Report</h3>
                <p className="text-sm text-gray-500 font-barlow mb-8 max-w-md mx-auto">
                  Supported formats: PDF, SCANNED IMAGES (JPG/PNG). <br />Ensure the text is legible.
                </p>

                <div className="flex justify-center">
                  <Button onClick={onButtonClick} variant="primary" className="px-8 py-3 !text-lg shadow-cyan-200/50 hover:shadow-cyan-300/50">
                    Browse Files
                  </Button>
                </div>
              </>
            ) : (
              <div className="py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{fileName}</h3>
                <p className="text-sm text-gray-500 mb-6">Ready for analysis</p>
                <div className="flex gap-4 justify-center">
                  <Button onClick={() => setFileName(null)} variant="outline" className="!py-2 !px-6 text-sm">Remove</Button>
                  <Button className="!py-2 !px-8 text-sm shadow-cyan-200/50">Analyze Now</Button>
                </div>
              </div>
            )}
          </div>

        </div>
      ) : (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <h3 className="text-xl font-bold font-poppins text-gray-800 mb-4 px-2">Previous Reports</h3>

          {/* Mock Item 1 */}
          <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 shadow-sm hover:shadow-cyan-100/50 transition-all flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <h4 className="font-bold text-gray-900 text-lg">Liver Scan Analysis</h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-yellow-100 text-yellow-700 uppercase tracking-wide">Action Needed</span>
              </div>
              <p className="text-gray-500 text-sm font-barlow">Feb 10, 2026 • Dr. A. Sharma</p>
            </div>

            <div className="flex gap-3">
              <a href="/dashboard/report/RPT-2026-001" className="px-5 py-2 rounded-full border border-gray-300 text-gray-600 font-bold text-sm hover:bg-gray-50 transition">View Report</a>
              <button onClick={() => setActiveTab("new")} className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-bold text-sm hover:bg-cyan-200 transition">Re-Analyze</button>
            </div>
          </div>

          {/* Mock Item 2 */}
          <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 shadow-sm hover:shadow-cyan-100/50 transition-all flex flex-col md:flex-row items-center gap-6 opacity-75">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500 shrink-0">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <h4 className="font-bold text-gray-800 text-lg">Liver Scan Analysis</h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-700 uppercase tracking-wide">Normal</span>
              </div>
              <p className="text-gray-500 text-sm font-barlow">Jan 15, 2026 • AI Diagnosis</p>
            </div>

            <div className="flex gap-3">
              <a href="/dashboard/report/RPT-2026-002" className="px-5 py-2 rounded-full border border-gray-300 text-gray-600 font-bold text-sm hover:bg-gray-50 transition">View Report</a>
              <button onClick={() => setActiveTab("new")} className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-bold text-sm hover:bg-cyan-200 transition">Re-Analyze</button>
            </div>
          </div>

        </div>
      )}
    </main>
  );
}