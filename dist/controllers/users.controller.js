import { UsersService } from '../services/users.service.js';
import { AppError } from '../utils/app-error.js';
import { sanitizeUser } from '../utils/security.js';
const service = new UsersService();
export class UsersController {
    async getAll(req, res) {
        try {
            const users = await service.getAll();
            res.status(200).json({
                success: true,
                message: 'Usuarios obtenidos correctamente',
                data: users.map(sanitizeUser),
                count: users.length
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                success: false,
                message: 'Error obteniendo usuarios',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }
    async getById(req, res) {
        try {
            const id = String(req.params.id);
            const user = await service.getById(id);
            res.status(200).json({
                success: true,
                message: 'Usuario obtenido correctamente',
                data: sanitizeUser(user)
            });
        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    success: false,
                    message: error.message,
                    error: error.details ?? error.message
                });
            }
            else {
                console.error(error);
                res.status(500).json({
                    success: false,
                    message: 'Error obteniendo usuario',
                    error: error instanceof Error ? error.message : 'Error desconocido'
                });
            }
        }
    }
    async create(req, res) {
        try {
            const payload = req.body;
            const user = await service.create(payload);
            res.status(201).json({
                success: true,
                message: 'Usuario creado correctamente',
                data: sanitizeUser(user)
            });
        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    success: false,
                    message: error.message,
                    error: error.details ?? error.message
                });
            }
            else {
                console.error(error);
                res.status(500).json({
                    success: false,
                    message: 'Error creando usuario',
                    error: error instanceof Error ? error.message : 'Error desconocido'
                });
            }
        }
    }
    async update(req, res) {
        try {
            const id = String(req.params.id);
            const payload = req.body;
            const user = await service.update(id, payload);
            res.status(200).json({
                success: true,
                message: 'Usuario actualizado correctamente',
                data: sanitizeUser(user)
            });
        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    success: false,
                    message: error.message,
                    error: error.details ?? error.message
                });
            }
            else {
                console.error(error);
                res.status(500).json({
                    success: false,
                    message: 'Error actualizando usuario',
                    error: error instanceof Error ? error.message : 'Error desconocido'
                });
            }
        }
    }
    async delete(req, res) {
        try {
            const id = String(req.params.id);
            await service.delete(id);
            res.status(200).json({
                success: true,
                message: 'Usuario eliminado correctamente'
            });
        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    success: false,
                    message: error.message,
                    error: error.details ?? error.message
                });
            }
            else {
                console.error(error);
                res.status(500).json({
                    success: false,
                    message: 'Error eliminando usuario',
                    error: error instanceof Error ? error.message : 'Error desconocido'
                });
            }
        }
    }
    async toggleStatus(req, res) {
        try {
            const id = String(req.params.id);
            const user = await service.toggleStatus(id);
            res.status(200).json({
                success: true,
                message: `Usuario ${user.activo ? 'activado' : 'desactivado'} correctamente`,
                data: sanitizeUser(user)
            });
        }
        catch (error) {
            if (error instanceof AppError) {
                res.status(error.statusCode).json({
                    success: false,
                    message: error.message,
                    error: error.details ?? error.message
                });
            }
            else {
                console.error(error);
                res.status(500).json({
                    success: false,
                    message: 'Error actualizando estado del usuario',
                    error: error instanceof Error ? error.message : 'Error desconocido'
                });
            }
        }
    }
}
