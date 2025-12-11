import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Services from '@/components/Services';
import Footer from '@/components/Footer';
import { getPortfolios } from '@/app/api/portfolio';
import Link from 'next/link';
import SelectedWorkCard from '@/components/SelectedWorkCard';

export default async function Home() {
  // 1. Ambil data dari database
  const allProjects = await getPortfolios();
  const latestProjects = allProjects.slice(0, 3);

  // Helper Thumbnail
  const getThumbnail = (jsonString: string) => {
    try {
      const parsed = JSON.parse(jsonString);
      return Array.isArray(parsed) ? parsed[0] : jsonString;
    } catch {
      return jsonString;
    }
  };

  return (
    <main className="bg-vixual-yellow min-h-screen selection:bg-vixual-red selection:text-white">
      <Navbar />
      <Hero />
      <Marquee />

      {/* Selected Works Section */}
      <section className="py-24 px-6 container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-vixual-dark">Selected Works</h2>
          <Link href="/portfolio" className="text-sm uppercase font-bold hover:text-vixual-red transition">
            (View All Projects)
          </Link>
        </div>

        {latestProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-screen md:h-[800px]">

            {/* ITEM 1: KIRI (BESAR) */}
            {latestProjects[0] && (
              <SelectedWorkCard
                href="/portfolio"
                thumbnail={getThumbnail(latestProjects[0].images)}
                title={latestProjects[0].title}
                category={latestProjects[0].category}
                variant="large"
              />
            )}

            {/* KANAN: STACK */}
            <div className="flex flex-col gap-6 h-full">

              {/* ITEM 2: KANAN ATAS */}
              {latestProjects[1] && (
                <div className="flex-1">
                  <SelectedWorkCard
                    href="/portfolio"
                    thumbnail={getThumbnail(latestProjects[1].images)}
                    title={latestProjects[1].title}
                    category={latestProjects[1].category}
                    variant="small"
                  />
                </div>
              )}

              {/* ITEM 3: KANAN BAWAH */}
              {latestProjects[2] && (
                <div className="flex-1">
                  <SelectedWorkCard
                    href="/portfolio"
                    thumbnail={getThumbnail(latestProjects[2].images)}
                    title={latestProjects[2].title}
                    category={latestProjects[2].category}
                    variant="small"
                  />
                </div>
              )}

            </div>
          </div>
        ) : (
          <div className="py-20 text-center border border-black/10 rounded-2xl">
            <p className="text-vixual-dark/50">Belum ada project yang diupload.</p>
          </div>
        )}
      </section>

      <Services />
      <Footer />
    </main>
  );
}