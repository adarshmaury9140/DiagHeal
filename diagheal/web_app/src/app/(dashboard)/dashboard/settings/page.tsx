"use client";
import Button from "@/components/ui/Button";

export default function SettingsPage() {
    return (
        <main className="p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-poppins font-semibold text-black mb-2">Account Settings</h1>
                <p className="text-gray-600 font-barlow">Manage your profile and preferences.</p>
            </header>

            <div className="max-w-3xl space-y-8">
                {/* Profile Section */}
                <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2.5rem] p-8 shadow-sm">
                    <h3 className="text-xl font-bold font-poppins mb-6">Profile Information</h3>
                    <div className="flex items-center gap-6 mb-8">
                        <div className="w-20 h-20 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-700 font-bold text-2xl">AD</div>
                        <div>
                            <Button variant="outline" className="text-sm !py-2 !px-4">Change Avatar</Button>
                        </div>
                    </div>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                <input type="text" defaultValue="Adarsh" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                <input type="text" defaultValue="Dubey" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                            <input type="email" defaultValue="adarsh@example.com" className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200" />
                        </div>
                        <div className="flex justify-end">
                            <Button className="!py-2">Save Changes</Button>
                        </div>
                    </form>
                </div>

                {/* Preferences */}
                <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2.5rem] p-8 shadow-sm">
                    <h3 className="text-xl font-bold font-poppins mb-6">Preferences</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white/50 rounded-xl">
                            <span className="font-medium text-gray-700">Email Notifications</span>
                            <div className="w-12 h-6 bg-cyan-500 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-white/50 rounded-xl">
                            <span className="font-medium text-gray-700">Dark Mode (Beta)</span>
                            <div className="w-12 h-6 bg-gray-300 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
