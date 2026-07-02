import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
import bcrypt from "bcrypt";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const adminUserData: Prisma.AdminUserCreateInput[] = [
  {
    username: "gatrons",
    name: "Gatrons Development",
    password: "Igatampan123",
  },
];

export async function main() {
  for (const adminUser of adminUserData) {
    const hashedPassword = await bcrypt.hash(adminUser.password, 12);

    await prisma.adminUser.upsert({
      where: {
        username: adminUser.username,
      },
      update: {
        name: adminUser.name,
        password: hashedPassword,
      },
      create: {
        username: adminUser.username,
        name: adminUser.name,
        password: hashedPassword,
      },
    });
  }

  console.log("Seeding completed successfully.");
}

main()
  .catch((error) => {
    console.error("Failed to seed admin user:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
