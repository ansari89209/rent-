// File: /backend/src/routes/auth.routes.js
// Authentication routes

import express from 'express';
import { register, login } from '../controllers/auth.controller.js';
import { registerValidation, loginValidation, validate } from '../utils/validation.js';

const router = express.Router();

router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);

export default router;
