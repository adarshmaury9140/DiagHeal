import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#f2f2eb]">
      <Sidebar />
      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64 relative overflow-hidden">
         {/* Background Blobs for Dashboard */}
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-teal-400 blur-[100px] opacity-20 rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-600 blur-[120px] opacity-15 rounded-full pointer-events-none" />
        
        <div className="relative z-10 p-6 md:p-12">
          {children}
        </div>
      </div>
    </div>
  );
}