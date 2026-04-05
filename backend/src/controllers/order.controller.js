import {} from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export const createOrder = async (req, res) => {
    const { userId, branchId, total, items } = req.body;
    try {
        const order = await prisma.order.create({
            data: {
                userId,
                branchId,
                total,
                items: {
                    create: items.map((item) => ({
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
        res.status(201).json(order);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create order' });
    }
};
export const getOrders = async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                items: { include: { product: true } },
                branch: true,
                user: true,
            },
        });
        res.json(orders);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
};
//# sourceMappingURL=order.controller.js.map