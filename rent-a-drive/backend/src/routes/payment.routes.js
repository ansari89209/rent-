// File: /backend/src/routes/payment.routes.js
// Payment routes

import express from 'express';
import { processMockPayment, getPaymentStatus } from '../controllers/payment.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/mock', protect, processMockPayment);
router.get('/:bookingId', protect, getPaymentStatus);

export default router;
