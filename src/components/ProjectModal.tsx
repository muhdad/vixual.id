'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Project = {
    id: string;
    title: string;
    category: string;
    images: string;
    description: string | null;
};

interface Props {
    isOpen: boolean;
    onClose: () => void;
    project: Project | null;
}

export default function ProjectModal({ isOpen, onClose, project }: Props) {
    const [gallery, setGallery] = useState<string[]>([]);

    useEffect(() => {
        if (project?.images) {
            try {
                const parsed = JSON.parse(project.images);
                setGallery(Array.isArray(parsed) ? parsed : [project.images]);
            } catch {
                setGallery([project.images]);
            }
        }
    }, [project]);

    useEffect(() => {
        if (isOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    // Helper Cek Video
    const isVideo = (url: string) => {
        return url.includes('/video/') || url.endsWith('.mp4') || url.endsWith('.webm');
    };

    if (!isOpen || !project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-999 bg-black/80 backdrop-blur-md cursor-pointer"
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.95 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="fixed inset-0 z-1000 pointer-events-none flex items-center justify-center p-4 md:p-8"
                    >
                        <div className="bg-[#FFFDF5] w-full max-w-6xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl pointer-events-auto flex flex-col md:flex-row relative">

                            <button onClick={onClose} className="absolute top-6 right-6 z-50 w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:bg-vixual-red hover:text-white transition shadow-lg text-xl font-bold">✕</button>

                            {/* KOLOM KIRI: GALERI */}
                            <div className="w-full md:w-2/3 bg-gray-100 overflow-y-auto max-h-[50vh] md:max-h-full p-4 md:p-8 custom-scrollbar">
                                <div className="flex flex-col gap-6">
                                    {gallery.map((media, idx) => (
                                        <div key={idx} className="rounded-2xl overflow-hidden shadow-sm bg-black">
                                            {isVideo(media) ? (
                                                // Jika Video: Tampilkan Player dengan Controls
                                                <video
                                                    src={media}
                                                    controls
                                                    className="w-full h-auto object-contain"
                                                />
                                            ) : (
                                                // Jika Gambar
                                                <img
                                                    src={media}
                                                    alt={`${project.title} - ${idx}`}
                                                    className="w-full h-auto object-cover"
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* KOLOM KANAN: INFO */}
                            <div className="w-full md:w-1/3 p-10 flex flex-col overflow-y-auto bg-[#FFFDF5] border-l border-gray-100">
                                <span className="inline-block self-start px-4 py-2 mb-6 text-[10px] font-bold uppercase tracking-widest text-white bg-vixual-red rounded-full">
                                    {project.category}
                                </span>
                                <h2 className="text-3xl md:text-5xl font-bold font-space text-vixual-dark mb-8 leading-[0.9] tracking-tight">
                                    {project.title}
                                </h2>
                                <div className="prose prose-lg text-gray-600 mb-10 leading-relaxed font-light">
                                    <p>{project.description || "No description provided."}</p>
                                </div>
                                <div className="mt-auto pt-8 border-t border-gray-200">
                                    <button className="w-full py-4 bg-vixual-dark text-white font-bold uppercase tracking-widest hover:bg-vixual-red transition rounded-xl shadow-lg">
                                        Start Similar Project
                                    </button>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}