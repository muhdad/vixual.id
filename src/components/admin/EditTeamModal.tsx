'use client';

import { useState } from 'react';
import { updateTeam } from '@/app/api/team';

type TeamData = {
    id: string;
    name: string;
    role: string;
    quote: string | null;
    image: string | null;
};

export default function EditTeamModal({ data }: { data: TeamData }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [preview, setPreview] = useState<string | null>(data.image);

    const handleClose = () => {
        setIsOpen(false);
        setPreview(data.image);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        await updateTeam(formData);
        setIsLoading(false);
        setIsOpen(false);
    }

    return (
        <>
            {/* TOMBOL EDIT WARNA KUNING (Vixual Yellow) */}
            <button
                onClick={() => setIsOpen(true)}
                className="bg-vixual-yellow text-vixual-dark px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#ffe175] transition"
            >
                Edit
            </button>

            {/* POPUP MODAL */}
            {isOpen && (
                <div className="fixed inset-0 z-999 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-lg rounded-2xl p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">

                        <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-xl">✕</button>

                        <h2 className="text-2xl font-bold font-space text-vixual-dark mb-6">Edit Member</h2>

                        <form action={handleSubmit} className="flex flex-col gap-5">

                            <input type="hidden" name="id" value={data.id} />

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
                                <input name="name" type="text" defaultValue={data.name} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red" required />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Role</label>
                                <input name="role" type="text" defaultValue={data.role} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red" required />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Photo (Leave empty to keep)</label>
                                <input
                                    name="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-vixual-red file:text-white"
                                />
                                {preview && (
                                    <div className="mt-3 w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200">
                                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Quote</label>
                                <textarea name="quote" rows={2} defaultValue={data.quote || ''} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red resize-none"></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="bg-vixual-dark text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-vixual-red transition mt-2 disabled:bg-gray-400"
                            >
                                {isLoading ? 'Updating...' : 'Save Changes'}
                            </button>

                        </form>
                    </div>
                </div>
            )}
        </>
    );
}