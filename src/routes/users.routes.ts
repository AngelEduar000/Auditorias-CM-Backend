import { Router } from 'express';
import { UsersController } from '../controllers/users.controller.js';

const router = Router();
const controller = new UsersController();

/**
 * GET /api/users
 * Obtiene todos los usuarios
 */
router.get('/', (req, res) => controller.getAll(req, res));

/**
 * GET /api/users/:id
 * Obtiene un usuario por ID
 */
router.get('/:id', (req, res) => controller.getById(req, res));

/**
 * POST /api/users
 * Crea un nuevo usuario
 * Body: { email, nombre, contrasenha, rol, area }
 */
router.post('/', (req, res) => controller.create(req, res));

/**
 * PUT /api/users/:id
 * Actualiza un usuario
 * Body: { email?, nombre?, rol?, area?, activo?, contrasenha? }
 */
router.put('/:id', (req, res) => controller.update(req, res));

/**
 * DELETE /api/users/:id
 * Elimina un usuario
 */
router.delete('/:id', (req, res) => controller.delete(req, res));

/**
 * PATCH /api/users/:id/toggle-status
 * Activa/desactiva un usuario
 */
router.patch('/:id/toggle-status', (req, res) => controller.toggleStatus(req, res));

export default router;
