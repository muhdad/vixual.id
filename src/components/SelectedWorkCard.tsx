'use client';

import Link from 'next/link';

interface SelectedWorkCardProps {
    href: string;
    thumbnail: string;
    title: string;
    category: string;
    variant: 'large' | 'small';
}

export default function SelectedWorkCard({ href, thumbnail, title, category, variant }: SelectedWorkCardProps) {
    // Helper Cek Video
    const isVideo = (url: string) => {
        return url.includes('/video/') || url.endsWith('.mp4') || url.endsWith('.webm');
    };

    const isLarge = variant === 'large';

    return (
        <Link
            href={href}
            className={`${isLarge ? 'bg-black' : 'bg-neutral-800'} rounded-2xl relative group overflow-hidden cursor-pointer border border-black/5 block w-full h-full`}
        >
            {/* --- MEDIA LOGIC (VIDEO / IMAGE) --- */}
            {isVideo(thumbnail) ? (
                <video
                    src={thumbnail}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
            ) : (
                <img
                    src={thumbnail}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
            )}

            <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white z-10">
                <h3 className={`${isLarge ? 'text-3xl' : 'text-2xl'} font-bold font-space`}>{title}</h3>
                <p className={`text-gray-300 ${isLarge ? 'text-sm' : 'text-xs'} mt-1 uppercase tracking-widest`}>{category}</p>
            </div>
        </Link>
    );
}
