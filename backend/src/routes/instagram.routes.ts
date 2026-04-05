import { Router } from 'express';
import { 
  getInstagramPosts, 
  createInstagramPost, 
  updateInstagramPost, 
  deleteInstagramPost 
} from '../controllers/instagram.controller.js';

const router = Router();

/**
 * @swagger
 * /api/instagram:
 *   get:
 *     summary: Get all instagram posts
 *     tags: [Instagram]
 *     responses:
 *       200:
 *         description: List of instagram posts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/InstagramPost'
 *   post:
 *     summary: Create a new instagram post
 *     tags: [Instagram]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InstagramPost'
 *     responses:
 *       201:
 *         description: Post created
 * 
 * /api/instagram/{id}:
 *   patch:
 *     summary: Update an instagram post
 *     tags: [Instagram]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InstagramPost'
 *     responses:
 *       200:
 *         description: Post updated
 *   delete:
 *     summary: Delete an instagram post
 *     tags: [Instagram]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Post deleted
 */
router.get('/', getInstagramPosts);
router.post('/', createInstagramPost);
router.patch('/:id', updateInstagramPost);
router.delete('/:id', deleteInstagramPost);

export default router;
