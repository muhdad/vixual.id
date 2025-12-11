'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Kirim data ke Auth.js
        const result = await signIn('credentials', {
            redirect: false,
            email,
            password,
        });

        setIsLoading(false);

        if (result?.error) {
            setError('Email atau password salah!');
        } else {
            // Login sukses, lempar ke dashboard
            router.push('/admin');
            router.refresh(); // Refresh agar layout admin sadar kita sudah login
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5F5F0]">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-gray-100 shadow-xl">

                <h1 className="text-3xl font-bold font-space text-vixual-red text-center mb-1">
                    VIXUAL<span className="text-vixual-dark">.ADMIN</span>
                </h1>
                <p className="text-center text-gray-500 mb-8">
                    Sign in to manage content
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:border-vixual-rtext-vixual-red focus:ring-1 focus:ring-vixual-rtext-vixual-red outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:border-vixual-rtext-vixual-red focus:ring-1 focus:ring-vixual-rtext-vixual-red outline-none"
                            required
                        />
                    </div>

                    {error && (
                        <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-vixual-red text-white py-3 rounded-lg font-bold hover:bg-[#a01e1e] transition disabled:bg-gray-400"
                    >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

            </div>
        </div>
    );
}