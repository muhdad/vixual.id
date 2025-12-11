'use client';

import Sidebar from '@/components/admin/Sidebar';
import { usePathname } from 'next/navigation';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Cek: Apakah user sedang di halaman login?
    const isLoginPage = pathname === '/admin/login';

    // JIKA DI LOGIN: Tampilkan isinya saja (Tanpa Sidebar)
    if (isLoginPage) {
        return <>{children}</>;
    }

    // JIKA BUKAN LOGIN: Tampilkan dengan Sidebar
    return (
        <div className="flex min-h-screen bg-[#F5F5F0]">
            <Sidebar />
            <main className="flex-1 ml-64 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}