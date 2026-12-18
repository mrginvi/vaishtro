import { PrismaClient, UserRole } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  { name: "3D Products", slug: "3d-products", sortOrder: 1, children: [
    ["Gods & Mythology", "gods-mythology"], ["Anime Models", "anime-models"],
    ["Cars & Showroom Models", "cars-showroom-models"], ["Customized 3D Printing", "customized-3d-printing"],
    ["Other 3D Models", "other-3d-models"]
  ]},
  { name: "Hampers", slug: "hampers", sortOrder: 2, children: [
    ["Birthday Hampers", "birthday-hampers"], ["Gift Hampers", "gift-hampers"],
    ["For Close Friends", "for-close-friends"], ["For Partner", "for-partner"],
    ["For Parents", "for-parents"], ["Customized Hampers", "customized-hampers"]
  ]},
  { name: "Men's Clothing", slug: "mens-clothing", sortOrder: 3, children: [
    ["T-shirts", "mens-tshirts"], ["Shirts", "mens-shirts"], ["Hoodies", "mens-hoodies"]
  ]},
  { name: "Women's Clothing", slug: "womens-clothing", sortOrder: 4, children: [
    ["Tops", "womens-tops"], ["T-shirts", "womens-tshirts"], ["Dresses", "womens-dresses"], ["Hoodies", "womens-hoodies"]
  ]}
];

async function main() {
  for (const category of categories) {
    const parent = await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, sortOrder: category.sortOrder, isActive: true },
      create: { name: category.name, slug: category.slug, sortOrder: category.sortOrder }
    });
    for (const [name, slug] of category.children) {
      await prisma.category.upsert({
        where: { slug },
        update: { name, parentId: parent.id, isActive: true },
        create: { name, slug, parentId: parent.id }
      });
    }
  }

  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const passwordHash = await hash(password, 12);
    await prisma.user.upsert({
      where: { email },
      update: { passwordHash, role: UserRole.SUPER_ADMIN },
      create: { email, passwordHash, role: UserRole.SUPER_ADMIN, name: "VAISHTRO Owner" }
    });
    console.log(`Super-admin account prepared for ${email}`);
  } else {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set; skipped super-admin bootstrap.");
  }
}

main().finally(async () => prisma.$disconnect());