import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function seed() {
  // Create bundles
  const bundles = [
    {
      name: "Starter Bundle",
      price: 1500,
      points: 40,
      description: "Perfect for beginners. Includes essential skincare products to start your journey.",
      products: "Face Wash, Moisturizer",
      image: "/products/starter.jpg",
    },
    {
      name: "Basic Bundle",
      price: 3000,
      points: 80,
      description: "A comprehensive starter kit with more skincare essentials.",
      products: "Face Wash, Moisturizer, Serum, Sunscreen",
      image: "/products/basic.jpg",
    },
    {
      name: "Premium Bundle",
      price: 4500,
      points: 120,
      description: "Premium skincare collection for serious enthusiasts.",
      products: "Face Wash, Moisturizer, Serum, Sunscreen, Night Cream, Toner",
      image: "/products/premium.jpg",
    },
    {
      name: "Elite Bundle",
      price: 6000,
      points: 200,
      description: "The ultimate skincare package with all premium products.",
      products: "Face Wash, Moisturizer, Serum, Sunscreen, Night Cream, Toner, Eye Cream, Face Mask",
      image: "/products/elite.jpg",
    },
  ];

  for (const bundle of bundles) {
    await prisma.bundle.upsert({
      where: { id: bundle.name.toLowerCase().replace(/\s/g, "-") },
      update: bundle,
      create: { id: bundle.name.toLowerCase().replace(/\s/g, "-"), ...bundle },
    });
  }

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@affiliate.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@affiliate.com",
      password: hashedPassword,
      referralCode: "ADMIN001",
      role: "admin",
      isActive: true,
      totalPoints: 0,
      activePoints: 0,
    },
  });

  console.log("Seed completed successfully!");
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
