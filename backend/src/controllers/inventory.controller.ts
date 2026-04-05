import { type Request, type Response } from 'express';
import prisma from '../config/prisma.js';

export const getBranchInventory = async (req: Request, res: Response) => {
  const { branchId } = req.params as { branchId: string };
  try {
    const inventory = await prisma.branchInventory.findMany({
      where: { branchId },
      include: { product: true },
    });
    res.json(inventory);
  } catch (error) {
    console.error('Fetch inventory error:', error);
    res.status(500).json({ error: 'Failed to fetch branch inventory' });
  }
};

export const updateInventory = async (req: Request, res: Response) => {
  const { branchId, productId } = req.params as { branchId: string, productId: string };
  const { stockQty, isInStock, branchPrice } = req.body;
  
  console.log(`[inventory]: Updating inventory for Branch: ${branchId}, Product: ${productId}`, { stockQty, isInStock, branchPrice });

  try {
    // Sanitize and convert values
    const data = {
      stockQty: typeof stockQty === 'number' ? stockQty : parseInt(stockQty as string) || 0,
      isInStock: typeof isInStock === 'boolean' ? isInStock : isInStock === 'true',
      branchPrice: branchPrice ? parseFloat(branchPrice as string) : null,
    };

    const inventory = await prisma.branchInventory.upsert({
      where: { branchId_productId: { branchId, productId } },
      update: data,
      create: { branchId, productId, ...data },
      include: { product: true },
    });
    
    res.json(inventory);
  } catch (error) {
    console.error('Update inventory error:', error);
    // Be more specific if it's a Prisma error
    if ((error as any).code === 'P2003') {
      return res.status(400).json({ error: 'Invalid Branch ID or Product ID' });
    }
    res.status(500).json({ error: 'Failed to update inventory' });
  }
};
