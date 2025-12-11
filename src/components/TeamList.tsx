'use client';

import { motion, Variants } from 'framer-motion';

interface TeamMember {
    id: string;
    name: string;
    role: string;
    quote: string | null;
    image: string | null;
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const itemVariants: Variants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: 'spring', stiffness: 50 }
    }
};

export default function TeamList({ data }: { data: TeamMember[] }) {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        >
            {data.map((member) => (
                <motion.div
                    key={member.id}
                    variants={itemVariants}
                    className="group cursor-pointer"
                >
                    {/* 1. FOTO CARD */}
                    <div className="relative w-full aspect-4/5 rounded-2xl overflow-hidden mb-6 bg-red-100">
                        {/* Layer Warna Merah (Overlay) */}
                        <div className="absolute inset-0 bg-vixual-red mix-blend-multiply z-10 opacity-100 group-hover:opacity-0 transition-opacity duration-500 ease-in-out"></div>

                        {/* Gambar Asli */}
                        <img
                            src={member.image || ''}
                            alt={member.name}
                            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                        />
                    </div>

                    {/* 2. INFO MEMBER */}
                    <div className="flex flex-col gap-2">
                        <h3 className="text-2xl font-bold font-space text-vixual-bg-vixual-red uppercase tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                            {member.name}
                        </h3>

                        <span className="text-xs font-bold tracking-[0.2em] text-black uppercase">
                            {member.role}
                        </span>

                        <div className="w-8 h-0.5 bg-vixual-red my-2 group-hover:w-16 transition-all duration-300"></div>

                        <p className="text-gray-500 italic text-sm font-serif leading-relaxed border-l-2 border-gray-200 pl-4 mt-2 group-hover:border-vixual-bg-vixual-red transition-colors duration-300">
                            "{member.quote}"
                        </p>
                    </div>

                </motion.div>
            ))}
        </motion.div>
    );
}