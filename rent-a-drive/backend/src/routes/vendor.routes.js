// File: /backend/src/routes/vendor.routes.js
// Vendor routes

import express from 'express';
import { 
  applyVendor, 
  getAllVendors, 
  approveVendor,
  getMyVendorProfile 
} from '../controllers/vendor.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/role.middleware.js';

const router = express.Router();

router.post('/apply', protect, authorize('USER', 'VENDOR'), applyVendor);
router.get('/me', protect, authorize('VENDOR'), getMyVendorProfile);
router.get('/', protect, authorize('ADMIN'), getAllVendors);
router.put('/:id/approve', protect, authorize('ADMIN'), approveVendor);

export default router;
