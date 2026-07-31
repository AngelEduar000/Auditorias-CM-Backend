import { supabase } from '../config/supabase.js';
export class UsersRepository {
    async findAll() {
        const { data, error } = await supabase
            .from('users')
            .select('*');
        if (error) {
            console.error('Error en findAll:', error);
            const isMissingTableError = error.message.includes("Could not find the table 'public.users'")
                || error.message.includes('schema cache');
            throw new Error(isMissingTableError
                ? 'La tabla public.users no existe en la base de datos conectada. Ejecuta la migración de users en Supabase y verifica que la URL y la clave del proyecto en .env correspondan al mismo proyecto.'
                : `Error obteniendo usuarios: ${error.message}`);
        }
        return data || [];
    }
    async findById(id) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', id)
            .single();
        if (error) {
            if (error.code === 'PGRST116') {
                return null; // No encontrado
            }
            console.error('Error en findById:', error);
            throw new Error(`Error obteniendo usuario: ${error.message}`);
        }
        return data;
    }
    async findByEmail(email) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();
        if (error) {
            if (error.code === 'PGRST116') {
                return null;
            }
            console.error('Error en findByEmail:', error);
            throw new Error(`Error buscando usuario por email: ${error.message}`);
        }
        return data;
    }
    async create(payload) {
        const newUser = {
            ...payload,
            uid: crypto.randomUUID?.() || `uid-${Date.now()}`,
            fechacreacion: new Date().toISOString(),
            fechaactualizacion: new Date().toISOString(),
        };
        const { data, error } = await supabase
            .from('users')
            .insert([newUser])
            .select()
            .single();
        if (error) {
            console.error('Error en create:', error);
            throw new Error(`Error creando usuario: ${error.message}`);
        }
        return data;
    }
    async update(id, payload) {
        const updateData = {
            ...payload,
            fechaactualizacion: new Date().toISOString(),
        };
        const { data, error } = await supabase
            .from('users')
            .update(updateData)
            .eq('id', id)
            .select()
            .single();
        if (error) {
            console.error('Error en update:', error);
            throw new Error(`Error actualizando usuario: ${error.message}`);
        }
        return data;
    }
    async delete(id) {
        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', id);
        if (error) {
            console.error('Error en delete:', error);
            throw new Error(`Error eliminando usuario: ${error.message}`);
        }
    }
    async toggleStatus(id) {
        // Primero obtener el usuario actual
        const user = await this.findById(id);
        if (!user)
            throw new Error('Usuario no encontrado');
        // Actualizar con estado inverso
        const { data, error } = await supabase
            .from('users')
            .update({ activo: !user.activo })
            .eq('id', id)
            .select()
            .single();
        if (error) {
            console.error('Error en toggleStatus:', error);
            throw new Error(`Error actualizando estado del usuario: ${error.message}`);
        }
        return data;
    }
}
