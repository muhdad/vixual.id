'use server'

import prisma from '@/lib/prisma';
import { v2 as cloudinary } from 'cloudinary';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// Konfigurasi Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function getDashboardStats() {
    try {
        const [portfolioCount, teamCount] = await Promise.all([
            prisma.portfolio.count(),
            prisma.team.count(),
        ]);
        return { portfolioCount, teamCount };
    } catch (error) {
        console.error("Gagal ambil stats:", error);
        return { portfolioCount: 0, teamCount: 0 };
    }
}

export async function getPortfolios() {
    try {
        const data = await prisma.portfolio.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return data;
    } catch (error) {
        console.error("Database Error:", error);
        return [];
    }
}

export async function createPortfolio(formData: FormData) {
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;

    const files = formData.getAll('images') as File[];

    if (!title || !category || files.length === 0) {
        return;
    }

    // Batas Maksimal 5 File
    if (files.length > 5) {
        console.error("Maksimal 5 file!");
        return;
    }

    try {
        const uploadedUrls: string[] = [];

        // Loop upload setiap file
        await Promise.all(files.map(async (file) => {
            const arrayBuffer = await file.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            const result: any = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    {
                        folder: 'vixual-portfolio',
                        resource_type: 'auto' // Mengizinkan Video & Gambar
                    },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                ).end(buffer);
            });

            uploadedUrls.push(result.secure_url);
        }));

        // Simpan Array URL sebagai string JSON
        await prisma.portfolio.create({
            data: {
                title,
                category,
                images: JSON.stringify(uploadedUrls),
                description,
            },
        });

    } catch (error) {
        console.error("Gagal Upload:", error);
        return;
    }

    revalidatePath('/admin/portfolio');
    revalidatePath('/portfolio');
    revalidatePath('/admin');

    redirect('/admin/portfolio');
}

// --- DELETE: Hapus Data ---
export async function deletePortfolio(id: string) {
    try {
        await prisma.portfolio.delete({ where: { id } });
        revalidatePath('/admin/portfolio');
        revalidatePath('/portfolio');
        revalidatePath('/admin');
    } catch (error) {
        console.error(error);
    }
}