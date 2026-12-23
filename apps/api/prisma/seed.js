import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
const email = "admin@visipix.local";
const passwordHash = await bcrypt.hash("Visipix@12345", 12);
await prisma.user.upsert({
  where: { email },
  update: { passwordHash, role: "ADMIN", active: true },
  create: { name: "Admin", email, passwordHash, role: "ADMIN" },
});
console.log("Login: " + email + " / Visipix@12345");
await prisma.$disconnect();
