'use client';

import { useState } from 'react';
import { deletePortfolio } from '@/app/api/portfolio';
import PortfolioDetailModal from '@/components/admin/PortfolioDetailModal';
import DeleteButton from '@/components/admin/DeleteButton';

type PortfolioData = {
    id: string;
    title: string;
    category: string;
    images: string;
    description: string | null;
};

export default function PortfolioTable({ data = [] }: { data: PortfolioData[] }) {
    const [selectedProject, setSelectedProject] = useState<PortfolioData | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const safeData = Array.isArray(data) ? data : [];

    // Helper 1: Ambil URL pertama (Thumbnail)
    const getThumbnail = (jsonString: string) => {
        try {
            const parsed = JSON.parse(jsonString);
            return Array.isArray(parsed) && parsed.length > 0 ? parsed[0] : jsonString;
        } catch {
            return jsonString;
        }
    };

    // Helper 2: Cek apakah URL adalah Video
    const isVideo = (url: string) => {
        if (!url) return false;
        // Cek ekstensi file atau segment URL dari Cloudinary
        return url.includes('/video/') || url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.mov');
    };

    const openDetail = (item: PortfolioData) => {
        setSelectedProject(item);
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                            <th className="p-5 w-16">No</th>
                            <th className="p-5 w-32">Thumbnail</th>
                            <th className="p-5">Title</th>
                            <th className="p-5 w-40">Category</th>
                            <th className="p-5 text-right w-48">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {safeData.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-10 text-center text-gray-400">
                                    Belum ada data.
                                </td>
                            </tr>
                        ) : (
                            safeData.map((item, index) => {
                                const thumbnailSrc = getThumbnail(item.images);

                                return (
                                    <tr key={item.id} className="hover:bg-gray-50 transition">
                                        <td className="p-5 font-bold text-gray-500">{index + 1}</td>

                                        <td className="p-5">
                                            <div className="w-20 h-14 bg-gray-200 rounded-lg overflow-hidden border border-gray-200 relative">
                                                {/* LOGIKA PEMILIHAN MEDIA */}
                                                {isVideo(thumbnailSrc) ? (
                                                    <video
                                                        src={thumbnailSrc}
                                                        className="w-full h-full object-cover"
                                                        muted
                                                        loop
                                                        autoPlay // Video kecil otomatis main
                                                        playsInline
                                                    />
                                                ) : (
                                                    <img
                                                        src={thumbnailSrc}
                                                        alt={item.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                )}
                                            </div>
                                        </td>

                                        <td className="p-5">
                                            <h3 className="font-bold text-vixual-dark font-space text-sm md:text-base">{item.title}</h3>
                                            <p className="text-xs text-gray-400 mt-1 line-clamp-1 max-w-[200px]">
                                                {item.description || '-'}
                                            </p>
                                        </td>

                                        <td className="p-5">
                                            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase border bg-white border-gray-200 text-gray-600 whitespace-nowrap">
                                                {item.category}
                                            </span>
                                        </td>

                                        <td className="p-5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => openDetail(item)}
                                                    className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-blue-100 transition"
                                                >
                                                    Detail
                                                </button>
                                                <DeleteButton id={item.id} onDelete={deletePortfolio} />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            <PortfolioDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                data={selectedProject}
            />
        </>
    );
}