import { Router } from 'express';
import authRoutes from './auth.route.js';
import boardRoutes from './board.route.js';
import columnRoutes from './column.route.js';
import cardRoutes from './card.route.js';

const router = Router();


router.use('/auth', authRoutes);
router.use('/boards', boardRoutes);
router.use('/columns', columnRoutes);
router.use('/cards', cardRoutes);


export default router;


