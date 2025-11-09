// File: /backend/src/routes/booking.routes.js
// Booking routes

import express from 'express';
import { 
  createBooking,
  getUserBookings,
  getVendorBookings,
  getAllBookings,
  confirmBooking,
  cancelBooking
} from '../controllers/booking.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/role.middleware.js';
import { bookingValidation, validate } from '../utils/validation.js';

const router = express.Router();

// User routes
router.post('/', protect, authorize('USER'), bookingValidation, validate, createBooking);
router.get('/user', protect, authorize('USER'), getUserBookings);

// Vendor routes
router.get('/vendor', protect, authorize('VENDOR'), getVendorBookings);

// Admin routes
router.get('/admin', protect, authorize('ADMIN'), getAllBookings);

// Confirmation and cancellation (VENDOR/ADMIN)
router.put('/:id/confirm', protect, authorize('VENDOR', 'ADMIN'), confirmBooking);
router.put('/:id/cancel', protect, authorize('USER', 'VENDOR', 'ADMIN'), cancelBooking);

export default router;
