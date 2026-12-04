import express from 'express';
import { createOrder, getOrders, updateOrder } from '../services/order.ts';

const router = express.Router();

router.get('/', getOrders);
router.post('/', createOrder);
router.patch('/:id', updateOrder);

export default router;