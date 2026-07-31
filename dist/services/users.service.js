import { UsersRepository } from '../repositories/users.repository.js';
import { NotFoundError, ValidationError } from '../utils/app-error.js';
import { hashPassword } from '../utils/security.js';
import { isNonEmptyString, isValidEmail, isValidUserRole, } from '../utils/validation.js';
export class UsersService {
    repository = new UsersRepository();
    async getAll() {
        return await this.repository.findAll();
    }
    async getById(id) {
        if (!id || !id.trim()) {
            throw new ValidationError('El ID del usuario es obligatorio');
        }
        const user = await this.repository.findById(id);
        if (!user) {
            throw new NotFoundError('Usuario no encontrado');
        }
        return user;
    }
    async create(payload) {
        const validatedPayload = this.validateCreatePayload(payload);
        // Verificar que el email no exista ya
        const existingUser = await this.repository.findByEmail(validatedPayload.email);
        if (existingUser) {
            throw new ValidationError('El email ya está registrado');
        }
        const createPayload = {
            ...validatedPayload,
            contrasenha: hashPassword(validatedPayload.contrasenha)
        };
        return await this.repository.create(createPayload);
    }
    async update(id, payload) {
        await this.getById(id);
        const validatedPayload = this.validateUpdatePayload(payload);
        // Si se está actualizando el email, verificar que no exista otro usuario con ese email
        if (validatedPayload.email) {
            const existingUser = await this.repository.findByEmail(validatedPayload.email);
            if (existingUser && existingUser.id !== id) {
                throw new ValidationError('El email ya está en uso por otro usuario');
            }
        }
        const updatePayload = {
            ...validatedPayload,
            ...(validatedPayload.contrasenha ? { contrasenha: hashPassword(validatedPayload.contrasenha) } : {})
        };
        return await this.repository.update(id, updatePayload);
    }
    async delete(id) {
        await this.getById(id);
        await this.repository.delete(id);
    }
    async toggleStatus(id) {
        await this.getById(id);
        return await this.repository.toggleStatus(id);
    }
    validateCreatePayload(payload) {
        if (!payload || typeof payload !== 'object') {
            throw new ValidationError('El cuerpo de la solicitud es inválido');
        }
        if (!isNonEmptyString(payload.email)) {
            throw new ValidationError('El email es obligatorio');
        }
        if (!isValidEmail(payload.email)) {
            throw new ValidationError('El email no es válido');
        }
        if (!isNonEmptyString(payload.nombre)) {
            throw new ValidationError('El nombre es obligatorio');
        }
        if (!isNonEmptyString(payload.contrasenha)) {
            throw new ValidationError('La contraseña es obligatoria');
        }
        if (payload.contrasenha.length < 8) {
            throw new ValidationError('La contraseña debe tener mínimo 8 caracteres');
        }
        if (!isNonEmptyString(payload.area)) {
            throw new ValidationError('El área es obligatoria');
        }
        if (!isValidUserRole(payload.rol)) {
            throw new ValidationError('El rol debe ser admin, auditor o user');
        }
        return payload;
    }
    validateUpdatePayload(payload) {
        if (!payload || typeof payload !== 'object') {
            throw new ValidationError('El cuerpo de la solicitud es inválido');
        }
        if (payload.email !== undefined && !isValidEmail(payload.email)) {
            throw new ValidationError('El email no es válido');
        }
        if (payload.nombre !== undefined && !isNonEmptyString(payload.nombre)) {
            throw new ValidationError('El nombre debe ser un texto válido');
        }
        if (payload.contrasenha !== undefined && payload.contrasenha.length < 8) {
            throw new ValidationError('La contraseña debe tener mínimo 8 caracteres');
        }
        if (payload.rol !== undefined && !isValidUserRole(payload.rol)) {
            throw new ValidationError('El rol debe ser admin, auditor o user');
        }
        if (payload.activo !== undefined && typeof payload.activo !== 'boolean') {
            throw new ValidationError('El estado debe ser verdadero o falso');
        }
        return payload;
    }
}
