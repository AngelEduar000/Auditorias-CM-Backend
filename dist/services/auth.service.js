import { UsersRepository } from '../repositories/users.repository.js';
import { AppError, NotFoundError, ValidationError } from '../utils/app-error.js';
import { verifyPassword, signToken, sanitizeUser } from '../utils/security.js';
const repository = new UsersRepository();
export class AuthService {
    async login(email, contrasenha) {
        if (!email || !email.trim()) {
            throw new ValidationError('El email es obligatorio');
        }
        if (!contrasenha || !contrasenha.trim()) {
            throw new ValidationError('La contraseña es obligatoria');
        }
        const user = await repository.findByEmail(email);
        if (!user) {
            throw new NotFoundError('Usuario no encontrado');
        }
        const passwordMatches = verifyPassword(contrasenha, user.contrasenha);
        if (!passwordMatches) {
            throw new AppError(401, 'Credenciales inválidas');
        }
        const token = signToken({ id: user.id, email: user.email, rol: user.rol });
        return {
            user: sanitizeUser(user),
            token
        };
    }
}
