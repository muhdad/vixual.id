// prisma/seed.ts

import "dotenv/config";
import prisma from "@/lib/prisma";
import * as bcrypt from 'bcryptjs';

async function main() {

    // --- 1. HASHING PASSWORD (Untuk password: asdasdasd) ---
    const hashedPassword = await bcrypt.hash('asdasdasd', 10);

    // --- 2. DATA USER ADMIN ---
    const userData = [
        {
            name: "Admin Vixual",
            email: "admin@vixual.id",
            password: hashedPassword, // Password: "asdasdasd"
        },
    ];

    // --- 3. EXECUTION LOGIC (Struktur yang Anda Inginkan) ---

    console.log("Memulai Seeding Admin Users...");

    // Menggunakan loop langsung dengan upsert (untuk mencegah error duplicate email)
    for (const data of userData) {
        await prisma.user.upsert({
            where: { email: data.email },
            update: { password: data.password, name: data.name },
            create: data,
        });
    }

    console.log("✅ Seeding Admin Users selesai! Password: asdasdasd");
}

main()
    .catch((e) => {
        console.error("Seeding gagal:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });