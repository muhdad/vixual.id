'use client';

import { useState } from 'react';

type Props = {
    id: string;
    onDelete: (id: string) => Promise<void>; // Menerima Server Action sebagai props
};

export default function DeleteButton({ id, onDelete }: Props) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleClick = async () => {
        // 1. Tampilkan Konfirmasi Browser Standar
        const isConfirmed = window.confirm("Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.");

        // 2. Jika Yes, jalankan Server Action
        if (isConfirmed) {
            setIsDeleting(true);
            await onDelete(id);
            setIsDeleting(false);
        }
    };

    return (
        <button
            onClick={handleClick}
            disabled={isDeleting}
            className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-red-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
    );
}