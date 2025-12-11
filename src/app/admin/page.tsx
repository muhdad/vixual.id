import { getDashboardStats } from '@/app/api/portfolio';
import AddPortfolioModal from '@/components/admin/AddPortfolioModal';
import AddTeamModal from '@/components/admin/AddTeamModal';

// Import Auth
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';

export default async function AdminDashboard() {
    // 1. CEK SESI (PROTEKSI)
    const session = await getServerSession(authOptions);

    // Jika tidak ada sesi, lempar ke halaman login
    if (!session) {
        redirect('/admin/login');
    }

    // 2. Ambil data dashboard
    const { portfolioCount, teamCount } = await getDashboardStats();

    return (
        <div>
            <h2 className="text-3xl font-bold font-space text-vixual-dark mb-8">Dashboard Overview</h2>

            {/* Grid Statistik */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

                {/* Kartu Portfolio */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">TOTAL PORTFOLIO</p>
                    <h3 className="text-4xl font-bold text-vixual-red font-space">{portfolioCount}</h3>
                    <p className="text-sm text-gray-500 mt-1">Projects Uploaded</p>
                </div>

                {/* Kartu Team */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">TOTAL TEAM</p>
                    <h3 className="text-4xl font-bold text-vixual-red font-space">{teamCount}</h3>
                    <p className="text-sm text-gray-500 mt-1">Active Members</p>
                </div>

            </div>

            {/* Quick Actions & Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Quick Actions */}
                <div className="bg-white p-8 rounded-2xl border border-gray-100">
                    <h3 className="text-xl font-bold mb-6 font-space">Quick Actions</h3>
                    <div className="space-y-4 flex flex-col">

                        {/* Modal Portfolio */}
                        <div className="w-full [&>button]:w-full [&>button]:justify-center [&>button]:py-4 [&>button]:text-sm">
                            <AddPortfolioModal />
                        </div>

                        {/* Modal Team */}
                        {/* PERBAIKAN: border-vixual-dtext-vixual-dark DIUBAH JADI border-vixual-dark */}
                        <div className="w-full [&>button]:w-full [&>button]:justify-center [&>button]:py-4 [&>button]:bg-white [&>button]:text-vixual-dark [&>button]:border-2 [&>button]:border-vixual-dark [&>button]:hover:bg-gray-50">
                            <AddTeamModal />
                        </div>

                    </div>
                </div>

                {/* System Status */}
                {/* PERBAIKAN: bg-vixual-rtext-vixual-red DIUBAH JADI bg-vixual-red */}
                <div className="bg-vixual-red p-8 rounded-2xl text-white flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-2 font-space">System Status</h3>
                        <p className="opacity-80">Next.js 16 & Auth Ready.</p>
                    </div>
                    <div className="mt-8">
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="font-bold">Database Connected</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}