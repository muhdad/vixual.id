import Navbar from '@/components/Navbar';
import TeamList from '@/components/TeamList';
import { getTeams } from '@/app/api/team';
import Link from 'next/link';
import Footer from '@/components/Footer';

export default async function TeamPage() {
    // 1. Ambil Data Real dari Database
    const teams = await getTeams();

    return (
        <main className="min-h-screen bg-[#FFFDF5] text-vixual-dark">
            <Navbar />

            {/* --- HEADER --- */}
            <section className="pt-40 pb-20 px-6 text-center">
                <div className="container mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold font-space text-vixual-red mb-6 tracking-tight animate-fade-in-up">
                        MEET THE MINDS
                    </h1>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed animate-fade-in-up delay-100">
                        Bukan sekadar tim, tapi kolektif kreatif yang mengubah ide liar menjadi visual ikonik.
                    </p>
                </div>
            </section>

            {/* --- TEAM GRID --- */}
            <section className="px-6 pb-32">
                <div className="container mx-auto">
                    {teams.length > 0 ? (
                        <TeamList data={teams} />
                    ) : (
                        <div className="text-center py-20 text-gray-400">
                            <p>Belum ada anggota tim yang ditambahkan.</p>
                        </div>
                    )}

                </div>
            </section>

            {/* --- FOOTER CTA --- */}
            <Footer />

        </main>
    );
}