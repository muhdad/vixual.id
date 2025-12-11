'use client';

import { useState } from 'react';
import { createTeam } from '@/app/api/team';

export default function AddTeamModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);

    const handleClose = () => {
        setIsOpen(false);
        setPreview(null);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        await createTeam(formData);
        setIsLoading(false);
        handleClose();
    }

    return (
        <>
            {/* TOMBOL PEMICU: Style Merah (Sama seperti Portfolio) */}
            <button
                onClick={() => setIsOpen(true)}
                className="bg-vixual-red text-white px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-[#a01e1e] transition shadow-md flex items-center gap-2"
            >
                <span>+</span> Add Member
            </button>

            {/* MODAL POPUP */}
            {isOpen && (
                <div className="fixed inset-0 z-999 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    {/* CONTAINER: Ukuran max-w-2xl (Sama seperti Portfolio) */}
                    <div className="bg-white w-full max-w-2xl rounded-2xl p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">

                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-red-100 hover:text-red-500 transition"
                        >
                            ✕
                        </button>

                        <h2 className="text-2xl font-bold font-space text-vixual-dark mb-6">Add Team Member</h2>

                        <form action={handleSubmit} className="flex flex-col gap-5">

                            {/* Nama */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red"
                                    required
                                />
                            </div>

                            {/* Jabatan */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Role / Position</label>
                                <input
                                    name="role"
                                    type="text"
                                    placeholder="Ex: CEO, Photographer"
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red"
                                    required
                                />
                            </div>

                            {/* Foto */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Photo</label>
                                <input
                                    name="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-vixual-red file:text-white"
                                    required
                                />
                                {preview && (
                                    <div className="mt-3 w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200">
                                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                )}
                            </div>

                            {/* Quote */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Quote</label>
                                <textarea
                                    name="quote"
                                    rows={3}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red resize-none"
                                ></textarea>
                            </div>

                            {/* Tombol Submit (Style Sama persis Portfolio) */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="bg-vixual-dark text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-vixual-red transition mt-2 disabled:bg-gray-400"
                            >
                                {isLoading ? 'Saving...' : 'Add Member'}
                            </button>

                        </form>
                    </div>
                </div>
            )}
        </>
    );
}