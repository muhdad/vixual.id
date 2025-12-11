import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb({
    host: "localhost",
    port: 3306,
    database: "vixual_db",
    user: "root",
    password: "",
});
const prisma = new PrismaClient({ adapter });

export default prisma;
