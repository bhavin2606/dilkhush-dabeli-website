import { Router } from 'express';
import { getBranchInventory, updateInventory } from '../controllers/inventory.controller.js';

const router = Router();

/**
 * @swagger
 * /api/inventory/{branchId}:
 *   get:
 *     summary: Get inventory for a branch
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: branchId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Branch inventory
 * 
 * /api/inventory/{branchId}/{productId}:
 *   patch:
 *     summary: Update branch inventory
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: branchId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Inventory'
 *     responses:
 *       200:
 *         description: Inventory updated
 */
router.get('/:branchId', getBranchInventory);
router.patch('/:branchId/:productId', updateInventory);

export default router;
