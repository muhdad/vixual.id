import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { getPortfolios } from '@/app/api/portfolio';
import PortfolioList from '@/components/PortfolioList';
import Footer from '@/components/Footer';

export default async function PortfolioPage() {
    // 1. Ambil Data Langsung dari Database (Backend)
    const projects = await getPortfolios();

    return (
        <main className="min-h-screen bg-[#FFFDF5] text-vixual-dark">
            <Navbar />

            {/* --- HEADER SECTION --- */}
            <section className="pt-40 pb-16 px-6 text-center">
                <div className="container mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold font-space text-vixual-red mb-6 uppercase tracking-tight">
                        Selected Works
                    </h1>
                    <p className="text-gray-500 max-w-xl mx-auto text-lg">
                        Kumpulan karya terbaik kami dalam Fotografi, Videografi, dan Pengembangan Web.
                    </p>
                </div>
            </section>

            {/* --- PANGGIL KOMPONEN CLIENT (Pass data projects kesini) --- */}
            <PortfolioList data={projects} />

            {/* --- FOOTER CTA --- */}
            <Footer />

        </main>
    );
}