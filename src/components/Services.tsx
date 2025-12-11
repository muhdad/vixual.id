'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const services = [
    {
        id: "01",
        title: "Brand Identity",
        desc: "Logo, Guidelines, Typography, Color Palette",
        src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "02",
        title: "Digital Marketing",
        desc: "Social Media Content, Copywriting, Ads Creative",
        src: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "03",
        title: "Web & App Development",
        desc: "Company Profile, Landing Page, UI/UX Design",
        src: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop"
    },
];

export default function Services() {
    const [activeImage, setActiveImage] = useState<string | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };

    return (
        <section
            id="services"
            onMouseMove={handleMouseMove}
            className="py-24 px-6 bg-vixual-yellow border-b border-black/5 relative cursor-default overflow-hidden"
        >
            <div className="container mx-auto relative z-10 max-w-7xl">

                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-vixual-red mb-16">
                    Our Capabilities
                </h2>

                <div className="flex flex-col w-full" onMouseLeave={() => setActiveImage(null)}>
                    {services.map((service) => (
                        <div
                            key={service.id}
                            onMouseEnter={() => setActiveImage(service.src)}
                            className="group w-full border-t border-vixual-red/30 py-14 transition-all duration-300 relative hover:bg-white/10"
                        >
                            <div className="flex flex-col md:flex-row items-baseline justify-between w-full gap-8">

                                {/* KIRI: Nomor & Judul */}
                                <div className="flex items-baseline gap-12 md:gap-16 w-full md:w-3/4">
                                    {/* NOMOR: MERAH */}
                                    <span className="text-lg font-bold text-vixual-red font-space">
                                        {service.id}
                                    </span>

                                    {/* JUDUL: MERAH (FIX: DIUBAH DARI HITAM JADI RED) */}
                                    <h3 className="text-3xl md:text-5xl font-bold text-vixual-red group-hover:translate-x-4 transition-transform duration-300 font-space tracking-tight">
                                        {service.title}
                                    </h3>
                                </div>

                                {/* KANAN: Deskripsi */}
                                <div className="w-full md:w-1/4 flex justify-start md:justify-end">
                                    <p className="text-vixual-dark/80 text-base font-medium max-w-sm md:text-right leading-relaxed font-inter">
                                        {service.desc}
                                    </p>
                                </div>

                            </div>
                        </div>
                    ))}

                    <div className="w-full border-t border-vixual-red/30"></div>
                </div>
            </div>

            {/* FLOATING IMAGE */}
            {activeImage && (
                <motion.div
                    className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block"
                    animate={{
                        x: mousePos.x + 30,
                        y: mousePos.y + 30,
                        opacity: 1,
                        scale: 1
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                >
                    <div className="w-[350px] h-[250px] overflow-hidden rounded-xl shadow-2xl border-4 border-white bg-gray-200">
                        <img
                            src={activeImage}
                            alt="Preview"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>
            )}

        </section>
    );
}