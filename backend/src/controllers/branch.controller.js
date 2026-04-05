import {} from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export const getBranches = async (req, res) => {
    try {
        const branches = await prisma.branch.findMany();
        res.json(branches);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch branches' });
    }
};
//# sourceMappingURL=branch.controller.js.map