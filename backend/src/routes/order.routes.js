import { Router } from 'express';
import { createOrder, getOrders } from '../controllers/order.controller.js';
const router = Router();
/**
 * @openapi
 * /api/orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [branchId, items, total]
 *             properties:
 *               userId:
 *                 type: string
 *               branchId:
 *                 type: string
 *               total:
 *                 type: number
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     productId:
 *                       type: string
 *                     quantity:
 *                       type: number
 *                     price:
 *                       type: number
 *     responses:
 *       201:
 *         description: Order created successfully
 */
router.post('/', createOrder);
/**
 * @openapi
 * /api/orders:
 *   get:
 *     summary: Get all orders
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: List of all orders
 */
router.get('/', getOrders);
export default router;
//# sourceMappingURL=order.routes.js.map