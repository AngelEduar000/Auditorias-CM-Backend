import { AuthService } from '../services/auth.service.js';
import { AppError } from '../utils/app-error.js';
const service = new AuthService();
export class AuthController {
    async login(req, res) {
        try {
            const { email, contrasenha } = req.body;
            const result = await service.login(email, contrasenha);
            res.status(200).json({
                success: true,
                message: 'Inicio de sesión exitoso',
                data: result
            });
        }
        catch (error) {
            if (error instanceof AppError) {
                return res.status(error.statusCode).json({
                    success: false,
                    message: error.message,
                    error: error.details ?? error.message
                });
            }
            console.error(error);
            res.status(500).json({
                success: false,
                message: 'Error en el inicio de sesión',
                error: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }
}
