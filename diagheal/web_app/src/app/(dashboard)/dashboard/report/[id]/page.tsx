"use client";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Mock Report Data
const REPORT_DATA = {
    id: "RPT-2026-001",
    date: "Feb 10, 2026",
    patientName: "Adarsh",
    age: 24,
    gender: "Male",
    doctor: "Dr. A. Sharma",
    status: "Review Required",
    score: 65, // Health score
    summary: "Elevated SGPT and SGOT levels indicating mild liver inflammation. Bilirubin is within normal range.",
    findings: [
        { name: "SGPT (ALT)", value: "55 U/L", status: "High", range: "7-56 U/L" },
        { name: "SGOT (AST)", value: "48 U/L", status: "Borderline", range: "5-40 U/L" },
        { name: "Total Bilirubin", value: "0.8 mg/dL", status: "Normal", range: "0.1-1.2 mg/dL" },
        { name: "ALP", value: "85 U/L", status: "Normal", range: "44-147 U/L" },
    ],
    recommendations: [
        "Reduce alcohol consumption immediately.",
        "Avoid fatty and fried foods.",
        "Repeat LFT after 4 weeks.",
        "Consult a gastroenterologist for further evaluation."
    ]
};

export default function ReportDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();

    return (
        <main className="p-8">
            <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                        <Link href="/dashboard" className="hover:text-cyan-700">Dashboard</Link>
                        <span>/</span>
                        <span>Report Details</span>
                    </div>
                    <h1 className="text-3xl font-poppins font-semibold text-black">Liver Function Test Report</h1>
                    <p className="text-gray-600 font-barlow">Generated on {REPORT_DATA.date}</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="!py-2" onClick={() => window.print()}>Download PDF</Button>
                    <Button className="!py-2" onClick={() => router.push("/analyze/liver")}>Re-Analyze</Button>
                </div>
            </header>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Report Content */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Score Card */}
                    <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] p-8 shadow-sm flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold font-poppins text-gray-800">Liver Health Score</h3>
                            <p className="text-sm text-gray-500">Based on biomarker analysis</p>
                        </div>
                        <div className="relative w-24 h-24 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-200" />
                                <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={251.2} strokeDashoffset={251.2 * (1 - REPORT_DATA.score / 100)} className="text-yellow-500" />
                            </svg>
                            <span className="absolute text-2xl font-bold text-gray-800">{REPORT_DATA.score}</span>
                        </div>
                    </div>

                    {/* AI Summary */}
                    <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="text-lg font-bold font-poppins text-gray-800 mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 text-xs">AI</span>
                            Analysis Summary
                        </h3>
                        <p className="text-gray-700 leading-relaxed font-barlow bg-cyan-50/50 p-4 rounded-xl border border-cyan-100">
                            {REPORT_DATA.summary}
                        </p>
                    </div>

                    {/* Detailed Findings Table */}
                    <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] p-8 shadow-sm overflow-hidden">
                        <h3 className="text-lg font-bold font-poppins text-gray-800 mb-6">Detailed Findings</h3>
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-sm text-gray-500 border-b border-gray-200">
                                    <th className="pb-4 font-medium pl-2">Biomarker</th>
                                    <th className="pb-4 font-medium">Result</th>
                                    <th className="pb-4 font-medium">Reference Range</th>
                                    <th className="pb-4 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="font-barlow">
                                {REPORT_DATA.findings.map((item, idx) => (
                                    <tr key={idx} className="border-b border-gray-100 last:border-0 hover:bg-white/50 transition">
                                        <td className="py-4 pl-2 font-medium text-gray-800">{item.name}</td>
                                        <td className="py-4 text-gray-700">{item.value}</td>
                                        <td className="py-4 text-xs text-gray-500">{item.range}</td>
                                        <td className="py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Normal' ? 'bg-green-100 text-green-700' :
                                                    item.status === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>

                {/* Sidebar Recommendations */}
                <div className="space-y-8">
                    <div className="bg-cyan-900 text-white rounded-[2rem] p-8 shadow-lg">
                        <h3 className="text-lg font-bold font-poppins mb-6">Recommendations</h3>
                        <ul className="space-y-4">
                            {REPORT_DATA.recommendations.map((rec, i) => (
                                <li key={i} className="flex gap-3 text-sm font-barlow leading-relaxed opacity-90">
                                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                                    {rec}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="text-lg font-bold font-poppins text-gray-800 mb-2">Next Check-up</h3>
                        <p className="text-sm text-gray-500 mb-4">Recommended follow-up based on your results.</p>
                        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <div className="text-center bg-white p-2 rounded-lg shadow-sm border border-gray-100">
                                <span className="block text-xs text-red-500 font-bold uppercase">Mar</span>
                                <span className="block text-xl font-bold text-gray-900">10</span>
                            </div>
                            <div>
                                <p className="font-bold text-gray-800 text-sm">Liver Function Test</p>
                                <p className="text-xs text-gray-500">Scheduled Reminder</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
