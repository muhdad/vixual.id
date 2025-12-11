'use client';

import { useState, useEffect } from 'react';

type PortfolioData = {
    id: string;
    title: string;
    category: string;
    images: string;
    description: string | null;
};

interface Props {
    isOpen: boolean;
    onClose: () => void;
    data: PortfolioData | null;
}

export default function PortfolioDetailModal({ isOpen, onClose, data }: Props) {
    const [gallery, setGallery] = useState<string[]>([]);

    useEffect(() => {
        if (data?.images) {
            try {
                const parsed = JSON.parse(data.images);
                setGallery(Array.isArray(parsed) ? parsed : [data.images]);
            } catch (e) {
                setGallery([data.images]);
            }
        }
    }, [data]);

    // Helper Cek Video
    const isVideo = (url: string) => {
        if (!url) return false;
        return url.includes('/video/') || url.endsWith('.mp4') || url.endsWith('.webm');
    };

    if (!isOpen || !data) return null;

    return (
        <div className="fixed inset-0 z-999 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col">

                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <div>
                        <h2 className="text-xl font-bold font-space text-vixual-dark">{data.title}</h2>
                        <span className="text-xs font-bold uppercase tracking-wider text-vixual-red bg-red-50 px-2 py-1 rounded border border-red-100">
                            {data.category}
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 hover:bg-red-500 hover:text-white transition flex items-center justify-center text-lg"
                    >
                        ✕
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 overflow-y-auto">

                    <div className="mb-8">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Description</h3>
                        <p className="text-gray-700 leading-relaxed text-sm">
                            {data.description || "Tidak ada deskripsi."}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                            Gallery & Media ({gallery.length})
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {gallery.map((mediaUrl, idx) => (
                                <div key={idx} className="relative group rounded-lg overflow-hidden border border-gray-100 bg-gray-100">

                                    {/* LOGIKA MEDIA */}
                                    {isVideo(mediaUrl) ? (
                                        // Jika Video: Tampilkan Player
                                        <div className="w-full aspect-video bg-black">
                                            <video
                                                src={mediaUrl}
                                                controls // Ada tombol play/pause
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                    ) : (
                                        // Jika Gambar: Tampilkan Image
                                        <div className="aspect-square relative">
                                            <img
                                                src={mediaUrl}
                                                alt={`Gallery ${idx}`}
                                                className="w-full h-full object-cover"
                                            />
                                            <a
                                                href={mediaUrl}
                                                target="_blank"
                                                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-[10px] font-bold uppercase tracking-widest"
                                            >
                                                View Full
                                            </a>
                                        </div>
                                    )}

                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 text-right">
                    <button onClick={onClose} className="px-6 py-2 bg-vixual-dark text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition">
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
}