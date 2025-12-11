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

// --- READ: Ambil Data Team ---
export async function getTeams() {
    try {
        const data = await prisma.team.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return data;
    } catch (error) {
        console.error("Database Error:", error);
        return [];
    }
}

// --- CREATE: Upload Foto & Simpan ---
export async function createTeam(formData: FormData) {
    const name = formData.get('name') as string;
    const role = formData.get('role') as string;
    const quote = formData.get('quote') as string;
    const file = formData.get('image') as File;

    // Validasi
    if (!name || !role || !file) {
        return;
    }

    try {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Upload ke folder 'vixual-team'
        const uploadResult: any = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: 'vixual-team', resource_type: 'image' },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(buffer);
        });

        // Simpan ke Database
        await prisma.team.create({
            data: {
                name,
                role,
                quote,
                image: uploadResult.secure_url,
            },
        });

    } catch (error) {
        console.error("Gagal Upload Team:", error);
        return;
    }

    // Refresh Halaman Admin & Public Team
    revalidatePath('/admin/team');
    revalidatePath('/team');

    redirect('/admin/team');
}

// ... (Kode sebelumnya biarkan saja) ...

// --- UPDATE: Edit Data ---
export async function updateTeam(formData: FormData) {
    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const role = formData.get('role') as string;
    const quote = formData.get('quote') as string;
    const file = formData.get('image') as File;

    if (!id || !name || !role) return;

    try {
        let imageUrl = undefined;

        // Cek apakah ada file baru yang diupload (size > 0)
        if (file && file.size > 0) {
            const arrayBuffer = await file.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            // Upload gambar baru
            const uploadResult: any = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    { folder: 'vixual-team', resource_type: 'image' },
                    (error, result) => { if (error) reject(error); else resolve(result); }
                ).end(buffer);
            });

            imageUrl = uploadResult.secure_url;
        }

        // Update ke Database
        await prisma.team.update({
            where: { id },
            data: {
                name,
                role,
                quote,
                // Jika imageUrl ada (upload baru), update gambar. Jika tidak, jangan ubah field image.
                ...(imageUrl && { image: imageUrl }),
            },
        });

    } catch (error) {
        console.error("Gagal Update Team:", error);
        return;
    }

    revalidatePath('/admin/team');
    revalidatePath('/team');
    redirect('/admin/team');
}

// --- DELETE ---
export async function deleteTeam(id: string) {
    try {
        await prisma.team.delete({ where: { id } });
        revalidatePath('/admin/team');
        revalidatePath('/team');
    } catch (error) {
        console.error("Gagal hapus team:", error);
    }
}
