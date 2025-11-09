// File: /backend/src/routes/vehicle.routes.js
// Vehicle routes

import express from 'express';
import { 
  getVehicles,
  getVehicle,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getMyVehicles
} from '../controllers/vehicle.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/role.middleware.js';
import { vehicleValidation, validate } from '../utils/validation.js';

const router = express.Router();

// Public routes
router.get('/', getVehicles);
router.get('/:id', getVehicle);

// Protected routes (VENDOR)
router.post('/', protect, authorize('VENDOR'), vehicleValidation, validate, createVehicle);
router.put('/:id', protect, authorize('VENDOR'), updateVehicle);
router.delete('/:id', protect, authorize('VENDOR'), deleteVehicle);
router.get('/vendor/my', protect, authorize('VENDOR'), getMyVehicles);

export default router;
