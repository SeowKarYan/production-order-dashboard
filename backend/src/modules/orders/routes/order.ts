import express from 'express';
import { createOrder, getOrders, updateOrder } from '../services/order.ts';
import { sessionAuthentication } from '../../../functions/middleware.ts';

const router = express.Router();

router.use(sessionAuthentication);

router.get('/', getOrders);
router.post('/', createOrder);
router.patch('/:id', updateOrder);

export default router;