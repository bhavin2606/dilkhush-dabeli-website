import prisma from './src/config/prisma.js';

async function test() {
  try {
    console.log("Testing Product.findMany()...");
    const products = await prisma.product.findMany({
      include: { category: true }
    });
    console.log(`Success: Found ${products.length} products.`);
    
    console.log("Testing BranchInventory.findMany()...");
    const inventory = await prisma.branchInventory.findMany({
      include: { product: true }
    });
    console.log(`Success: Found ${inventory.length} inventory records.`);

  } catch (error: any) {
    console.error("DEBUG ERROR:", error.message);
    if (error.code) console.error("Prisma Error Code:", error.code);
  } finally {
    await prisma.$disconnect();
  }
}

test();
