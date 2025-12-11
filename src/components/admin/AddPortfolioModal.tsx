'use client';

import { useState } from 'react';
import { createPortfolio } from '@/app/api/portfolio';

export default function AddPortfolioModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [previews, setPreviews] = useState<{ url: string, type: string }[]>([]);

    const handleClose = () => {
        setIsOpen(false);
        setPreviews([]);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            if (files.length > 5) {
                alert("Maksimal 5 file!");
                e.target.value = "";
                setPreviews([]);
                return;
            }

            const newPreviews = Array.from(files).map(file => ({
                url: URL.createObjectURL(file),
                type: file.type // Simpan tipe file (image/jpeg atau video/mp4)
            }));
            setPreviews(newPreviews);
        }
    };

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        await createPortfolio(formData);
        setIsLoading(false);
        handleClose();
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="bg-vixual-red text-white px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-[#a01e1e] transition shadow-md flex items-center gap-2"
            >
                <span>+</span> Add New Project
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-999 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-2xl rounded-2xl p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">

                        <button onClick={handleClose} className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-red-100 hover:text-red-500 transition">✕</button>

                        <h2 className="text-2xl font-bold font-space text-vixual-dark mb-6">Add New Project</h2>

                        <form action={handleSubmit} className="flex flex-col gap-5">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Project Title</label>
                                <input name="title" type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red" required />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Category</label>
                                <select name="category" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red">
                                    <option value="branding">Branding</option>
                                    <option value="graphy">Photo & Video</option>
                                    <option value="web">Web & APP</option>
                                    <option value="retainer">Retainer</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Upload Files (Max 5)</label>
                                <input
                                    name="images"
                                    type="file"
                                    accept="image/*,video/*" // <--- TERIMA VIDEO & GAMBAR
                                    multiple
                                    onChange={handleFileChange}
                                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-vixual-red file:text-white"
                                    required
                                />
                                {/* Preview Area */}
                                {previews.length > 0 && (
                                    <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                                        {previews.map((item, idx) => (
                                            <div key={idx} className="w-24 h-24 shrink-0 rounded-md overflow-hidden border border-gray-300 bg-black">
                                                {item.type.startsWith('video') ? (
                                                    <video src={item.url} className="w-full h-full object-cover opacity-80" />
                                                ) : (
                                                    <img src={item.url} alt="Preview" className="w-full h-full object-cover" />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Description</label>
                                <textarea name="description" rows={3} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-vixual-red resize-none"></textarea>
                            </div>

                            <button type="submit" disabled={isLoading} className="bg-vixual-dark text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-vixual-red transition mt-2 disabled:bg-gray-400">
                                {isLoading ? 'Uploading (Please Wait)...' : 'Save Project'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}