import { supabase } from '../config/supabase.js';
export class AuditsRepository {
    async findAll() {
        const { data, error } = await supabase
            .from('audits')
            .select('*')
            .order('created_at', { ascending: false });
        if (error) {
            throw error;
        }
        return data;
    }
    async findById(id) {
        const { data, error } = await supabase
            .from('audits')
            .select('*')
            .eq('id', id)
            .maybeSingle();
        if (error) {
            throw error;
        }
        return data;
    }
    async create(payload) {
        const { data, error } = await supabase
            .from('audits')
            .insert(payload)
            .select('*')
            .single();
        if (error) {
            throw error;
        }
        return data;
    }
    async update(id, payload) {
        const { data, error } = await supabase
            .from('audits')
            .update(payload)
            .eq('id', id)
            .select('*')
            .single();
        if (error) {
            throw error;
        }
        return data;
    }
    async delete(id) {
        const { error } = await supabase
            .from('audits')
            .delete()
            .eq('id', id);
        if (error) {
            throw error;
        }
    }
}
