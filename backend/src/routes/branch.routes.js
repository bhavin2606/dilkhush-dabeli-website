import { Router } from 'express';
import { getBranches } from '../controllers/branch.controller.js';
const router = Router();
/**
 * @openapi
 * /api/branches:
 *   get:
 *     summary: Get all branches
 *     tags: [Branches]
 *     responses:
 *       200:
 *         description: List of all branches
 */
router.get('/', getBranches);
export default router;
//# sourceMappingURL=branch.routes.js.map