// File: /backend/src/routes/user.routes.js
// User routes

import express from 'express';
import { getMe, updateMe } from '../controllers/user.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

export default router;
