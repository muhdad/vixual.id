import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/prisma"; // Pastikan ini mengarah ke file prisma client Anda
import * as bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    // 1. Konfigurasi Provider (Login pakai Email & Password)
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials.password) return null;

                // Cek user di database
                const user = await prisma.user.findUnique({
                    where: { email: credentials.email }
                });

                if (!user) return null;

                // Cek password
                const passwordMatch = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                if (!passwordMatch) return null;

                // Login sukses, kembalikan data user
                return {
                    id: user.id,
                    name: user.name,
                    email: user.email
                };
            }
        })
    ],

    // 2. Konfigurasi Halaman Login
    pages: {
        signIn: "/admin/login", // Kita akan buat halaman ini nanti
    },

    // 3. Konfigurasi Session
    session: {
        strategy: "jwt",
    },

    // 4. Callbacks (Agar ID user tersimpan di session)
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
            }
            return session;
        }
    },

    // 5. Secret Key (Wajib ada di .env)
    secret: process.env.AUTH_SECRET,
};