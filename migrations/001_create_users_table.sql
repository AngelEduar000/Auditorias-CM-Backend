-- Crear tabla de usuarios en Supabase
-- Ejecuta esto en la consola SQL de Supabase

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  rol VARCHAR(50) NOT NULL CHECK (rol IN ('admin', 'auditor', 'user')),
  area VARCHAR(255) NOT NULL,
  activo BOOLEAN DEFAULT true,
  contrasenha VARCHAR(255) NOT NULL,
  uid VARCHAR(255) UNIQUE,
  fechaCreacion TIMESTAMP DEFAULT now(),
  fechaActualizacion TIMESTAMP DEFAULT now()
);

-- Crear índices para mejor rendimiento
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_rol ON users(rol);
CREATE INDEX idx_users_activo ON users(activo);

-- Insertar usuarios de ejemplo
INSERT INTO users (email, nombre, rol, area, activo, contrasenha, uid, fechaCreacion)
VALUES
  ('aseveranda1@empresa.com', 'Aseveranda', 'admin', 'Admin', true, 'hashedpassword123', '6f827f6c-f6e31', now()),
  ('fabian@empresa.com', 'Fabián', 'admin', 'Sistemas', true, 'hashedpassword456', '3236a921-353bc', now())
ON CONFLICT DO NOTHING;

-- Habilitar RLS (Row Level Security) si es necesario
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Permitir lectura pública (opcional - ajusta según tu seguridad)
CREATE POLICY "allow_read" ON users
  FOR SELECT USING (true);

-- Permitir creación desde la API del backend
CREATE POLICY "allow_insert" ON users
  FOR INSERT WITH CHECK (true);

-- Permitir actualización desde la API del backend
CREATE POLICY "allow_update" ON users
  FOR UPDATE USING (true) WITH CHECK (true);

-- Permitir eliminación desde la API del backend
CREATE POLICY "allow_delete" ON users
  FOR DELETE USING (true);
