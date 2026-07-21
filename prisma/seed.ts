import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.adminSetting.findUnique({ where: { id: "admin" } });
  if (!existing) {
    const hash = await bcrypt.hash("admin123", 12);
    await prisma.adminSetting.create({ data: { id: "admin", password: hash } });
    console.log("Admin password set to: admin123");
  } else {
    console.log("Admin already set up");
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
