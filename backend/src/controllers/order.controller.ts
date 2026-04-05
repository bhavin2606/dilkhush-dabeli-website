import { type Request, type Response } from 'express';
import prisma from '../config/prisma.js';

export const createOrder = async (req: Request, res: Response) => {
  const { 
    userId, 
    branchId, 
    orderSource, 
    customerName, 
    customerPhone, 
    total, 
    taxAmount,
    paymentStatus, 
    paymentMethod, 
    razorpayOrderId,
    items 
  } = req.body;
  
  try {
    const order = await prisma.order.create({
      data: {
        userId,
        branchId,
        orderSource,
        customerName,
        customerPhone,
        total,
        taxAmount: taxAmount || 0,
        paymentStatus,
        paymentMethod,
        razorpayOrderId,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    // Stock Maintenance: Deduct stock if it's a shippable item or tracked
    for (const item of items) {
      const inventory = await prisma.branchInventory.findUnique({
        where: { branchId_productId: { branchId, productId: item.productId } }
      });
      
      if (inventory && inventory.stockQty >= item.quantity) {
        await prisma.branchInventory.update({
          where: { branchId_productId: { branchId, productId: item.productId } },
          data: { stockQty: { decrement: item.quantity } }
        });
      }
    }

    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  const { branchId, userId } = req.query;
  try {
    const orders = await prisma.order.findMany({
      where: {
        branchId: branchId as string | undefined,
        userId: userId as string | undefined,
      },
      include: {
        items: { include: { product: true } },
        branch: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const { status, paymentStatus } = req.body;
  try {
    const order = await prisma.order.update({
      where: { id },
      data: { status, paymentStatus },
    });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
};
