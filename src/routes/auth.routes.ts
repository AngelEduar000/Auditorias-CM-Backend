import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';

const router = Router();
const controller = new AuthController();

/**
 * POST /api/auth/login
 * Inicia sesión con email y contraseña.
 */
router.post('/login', (req, res) => controller.login(req, res));

export default router;
