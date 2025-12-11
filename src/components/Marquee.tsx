'use client';

import { motion } from 'framer-motion';

export default function Marquee() {
    const text = "BRANDING STRATEGY — SOCIAL MEDIA MANAGEMENT — UI/UX DESIGN — PACKAGING — ";

    // Duplikasi teks agar cukup panjang
    const repeatedText = Array(4).fill(text);

    return (
        <div className="bg-vixual-red py-4 overflow-hidden border-y-4 border-black border-double relative z-20">
            <div className="flex w-max">
                <motion.div
                    className="flex whitespace-nowrap"
                    animate={{ x: "-100%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 15, // Sesuaikan kecepatan di sini
                    }}
                >
                    {repeatedText.map((item, index) => (
                        <span key={`a-${index}`} className="text-white font-bold text-2xl md:text-4xl font-space uppercase pr-8">
                            {item}
                        </span>
                    ))}
                </motion.div>
                <motion.div
                    className="flex whitespace-nowrap"
                    animate={{ x: "-100%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 15, // Sesuaikan kecepatan di sini
                    }}
                >
                    {repeatedText.map((item, index) => (
                        <span key={`b-${index}`} className="text-white font-bold text-2xl md:text-4xl font-space uppercase pr-8">
                            {item}
                        </span>
                    ))}
                </motion.div>

            </div>
        </div>
    );
}