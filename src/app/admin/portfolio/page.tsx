import { getPortfolios } from '@/app/api/portfolio';
import AddPortfolioModal from '@/components/admin/AddPortfolioModal';
import PortfolioTable from '@/components/admin/PortfolioTable'; // Import Tabel Baru

export default async function ManagePortfolio() {
    // 1. Ambil Data
    const portfolios = await getPortfolios();

    return (
        <div>
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-space text-vixual-dark">Manage Portfolio</h1>
                    <p className="text-gray-500 text-sm mt-1">Total Project: {portfolios.length}</p>
                </div>

                {/* Tombol Add (Modal) */}
                <AddPortfolioModal />
            </div>

            {/* Tabel Data (Include Modal Detail di dalamnya) */}
            <PortfolioTable data={portfolios} />

        </div>
    );
}