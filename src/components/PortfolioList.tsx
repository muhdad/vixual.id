'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectModal from './ProjectModal';

interface Project {
    id: string;
    title: string;
    category: string;
    images: string;
    description: string | null;
}

const categories = [
    { id: 'all', label: 'All' },
    { id: 'branding', label: 'Branding' },
    { id: 'graphy', label: 'Photo & Video' },
    { id: 'web', label: 'Web & APP' },
    { id: 'retainer', label: 'Retainer' },
];

export default function PortfolioList({ data }: { data: Project[] }) {
    const [filter, setFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredProjects = data.filter(project =>
        filter === 'all' ? true : project.category === filter
    );

    const openModal = (project: Project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    // Helper Cek Video
    const isVideo = (url: string) => {
        return url.includes('/video/') || url.endsWith('.mp4') || url.endsWith('.webm');
    };

    return (
        <>
            {/* FILTER BUTTONS */}
            <section className="px-6 mb-12">
                <div className="container mx-auto flex flex-wrap justify-center gap-4">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`px-6 py-2 rounded-full text-sm font-bold font-space uppercase tracking-wider border-2 transition-all duration-300
                ${filter === cat.id
                                    ? 'bg-vixual-red border-vixual-red text-white'
                                    : 'bg-transparent border-vixual-red text-vixual-red hover:bg-vixual-red hover:text-white'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </section>

            {/* GRID GALLERY */}
            <section className="px-6 pb-32">
                <div className="container mx-auto">
                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence>
                            {filteredProjects.map((item) => {
                                // Ambil Thumbnail (Item Pertama)
                                let thumbnail = item.images;
                                try {
                                    const parsed = JSON.parse(item.images);
                                    if (Array.isArray(parsed) && parsed.length > 0) thumbnail = parsed[0];
                                } catch { }

                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        onClick={() => openModal(item)}
                                        className="group relative h-[350px] rounded-2xl overflow-hidden cursor-pointer bg-gray-100 shadow-lg hover:shadow-xl transition-shadow"
                                    >
                                        {/* Badge */}
                                        <span className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full z-20">
                                            {item.category}
                                        </span>

                                        {/* --- MEDIA LOGIC (VIDEO / IMAGE) --- */}
                                        {isVideo(thumbnail) ? (
                                            <video
                                                src={thumbnail}
                                                autoPlay muted loop playsInline
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                        ) : (
                                            <img
                                                src={thumbnail}
                                                alt={item.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                        )}

                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 z-10">
                                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                <h3 className="text-white text-2xl font-bold font-space mb-1">{item.title}</h3>
                                                <p className="text-gray-300 text-sm mb-4 line-clamp-2">{item.description}</p>

                                                <div className="w-10 h-10 rounded-full bg-vixual-red flex items-center justify-center text-white">
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>

                    {filteredProjects.length === 0 && (
                        <div className="text-center py-20 text-gray-400">
                            <p>No projects found in this category.</p>
                        </div>
                    )}
                </div>
            </section>

            <ProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                project={selectedProject}
            />
        </>
    );
}