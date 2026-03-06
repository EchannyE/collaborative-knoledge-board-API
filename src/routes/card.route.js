import { Router } from 'express';
import * as cardController from '../controllers/card.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { cardRules, commentRules } from '../middlewares/validation.middleware.js';

/**
 * @swagger
 * /columns/{columnId}/cards:
 *   post:
 *     summary: Create a card in a column
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: columnId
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
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               dueDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Card created
 *       400:
 *         description: Invalid input
 * /cards/{id}:
 *   get:
 *     summary: Get a card by ID
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Card ID
 *     responses:
 *       200:
 *         description: Card details
 *       404:
 *         description: Card not found
 *   put:
 *     summary: Update a card
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Card ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               dueDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Card updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Card not found
 *   delete:
 *     summary: Delete a card
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Card ID
 *     responses:
 *       204:
 *         description: Card deleted
 *       404:
 *         description: Card not found
 * /cards/{id}/assign:
 *   post:
 *     summary: Assign a card to a user
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Card ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Card assigned
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Card not found
 * /cards/{id}/due-date:
 *   post:
 *     summary: Set due date for a card
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Card ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               dueDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Due date set
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Card not found
 */

const router = Router();

router.use(protect);

router.post('/columns/:columnId/cards', cardRules, cardController.create);
router.get('/cards/:id', cardController.getOne);
router.put('/cards/:id', cardRules, cardController.update);
router.delete('/cards/:id', cardController.remove);
router.post('/cards/:id/assign', cardController.assignCard);
router.post('/cards/:id/due-date', cardController.setDueDate);
export default router;