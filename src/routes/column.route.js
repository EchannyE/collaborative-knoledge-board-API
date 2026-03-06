import { Router } from 'express';
import * as columnController from '../controllers/column.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { columnRules } from '../middlewares/validation.middleware.js';

/**
 * @swagger
 * /boards/{boardId}/columns:
 *   post:
 *     summary: Create a column in a board
 *     tags: [Columns]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: boardId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Board ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *     responses:
 *       201:
 *         description: Column created
 *       400:
 *         description: Invalid input
 * /columns/{id}:
 *   put:
 *     summary: Update a column
 *     tags: [Columns]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Column ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *     responses:
 *       200:
 *         description: Column updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Column not found
 *   delete:
 *     summary: Delete a column
 *     tags: [Columns]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Column ID
 *     responses:
 *       204:
 *         description: Column deleted
 *       404:
 *         description: Column not found
 */

const router = Router();

router.use(protect);

router.post('/boards/:boardId/columns', columnRules, columnController.create);
router.put('/columns/:id', columnRules, columnController.update);
router.delete('/columns/:id', columnController.remove);

export default router;