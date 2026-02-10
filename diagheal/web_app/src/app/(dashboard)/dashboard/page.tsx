export default function DashboardPage() {
    return (
        <main className="p-8">
            <header className="mb-12">
                <h1 className="text-3xl md:text-4xl font-poppins font-semibold text-black mb-2">My Dashboard</h1>
                <p className="text-gray-600 font-barlow tracking-wide">Welcome back. Here is your health overview.</p>
            </header>

            <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2.5rem] p-8 shadow-lg">
                <h2 className="text-2xl font-poppins font-bold text-gray-900 mb-4">Recent Activities</h2>

                <div className="space-y-4">
                    {/* Mock History Item 1 */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/50 border border-gray-100 p-6 rounded-2xl hover:border-cyan-200 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-700">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">Liver Scan Analysis</h4>
                                <p className="text-xs text-gray-500">ID: RPT-2026-001 • Feb 10, 2026</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">Action Needed</span>
                            <a href="/dashboard/report/RPT-2026-001" className="text-sm font-bold text-cyan-700 hover:underline">View Report</a>
                        </div>
                    </div>

                    {/* Mock History Item 2 */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/50 border border-gray-100 p-6 rounded-2xl hover:border-cyan-200 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">Kidney Check (Legacy)</h4>
                                <p className="text-xs text-gray-500">ID: RPT-2025-098 • Dec 22, 2025</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">Normal</span>
                            <a href="/dashboard/report/RPT-2025-098" className="text-sm font-bold text-cyan-700 hover:underline">View Report</a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <a href="/analyze" className="inline-block px-8 py-3 bg-cyan-600 text-white font-bold rounded-full hover:bg-cyan-700 transition-colors shadow-lg shadow-cyan-200/50">Start New Analysis</a>
                </div>
            </div>
        </main>
    );
}
