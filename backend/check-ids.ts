import prisma from './src/config/prisma.js';

async function run() {
  try {
    const branches = await prisma.branch.findMany({ select: { id: true, name: true } });
    const products = await prisma.product.findMany({ select: { id: true, name: true } });
    
    console.log('--- BRANCHES ---');
    console.table(branches);
    
    console.log('--- PRODUCTS ---');
    console.table(products);

    const inventory = await prisma.branchInventory.findMany();
    console.log('--- INVENTORY ---');
    console.table(inventory);

  } catch (error: any) {
    console.error("ERROR:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

run();
