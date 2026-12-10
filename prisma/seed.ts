import { categories } from "./data/categories";
import { product } from "./data/product";
import { PrismaClient } from "@/src/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
  try {
    await prisma.category.createMany({
      data: categories,
    });
    await prisma.product.createMany({
      data: product,
    });
    console.log('====================================');
    console.log("ejecutado correctamente");
    console.log('====================================');
  } catch (error) {
    console.log("====================================");
    console.log(error);
    console.log("====================================");
  }
}

main()
    .then()
    .catch()
