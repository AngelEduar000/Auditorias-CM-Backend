# API de Usuarios - Backend Auditorías CM

Este documento describe los endpoints disponibles para la gestión de usuarios.

## Endpoints

### 1. GET /api/users
Obtiene todos los usuarios del sistema.

**Response:**
```json
{
  "success": true,
  "message": "Usuarios obtenidos correctamente",
  "data": [
    {
      "id": "uuid-here",
      "email": "usuario@empresa.com",
      "nombre": "Nombre Usuario",
      "rol": "admin",
      "area": "Admin",
      "activo": true,
      "contrasenha": "••••••••",
      "uid": "uid-123456",
      "fechaCreacion": "2024-01-15T10:30:00Z",
      "fechaActualizacion": "2024-01-15T10:30:00Z"
    }
  ],
  "count": 1
}
```

### 2. GET /api/users/:id
Obtiene un usuario específico por su ID.

**Parameters:**
- `id` (string, UUID): ID del usuario

**Response:**
```json
{
  "success": true,
  "message": "Usuario obtenido correctamente",
  "data": { ... usuario ... }
}
```

### 3. POST /api/users
Crea un nuevo usuario.

**Body:**
```json
{
  "email": "nuevo@empresa.com",
  "nombre": "Nuevo Usuario",
  "contrasenha": "password123",
  "rol": "auditor",
  "area": "Auditoría"
}
```

**Response:** (HTTP 201)
```json
{
  "success": true,
  "message": "Usuario creado correctamente",
  "data": { ... usuario creado ... }
}
```

**Validaciones:**
- Email debe ser válido y único
- Nombre es requerido (no vacío)
- Contraseña mínimo 8 caracteres
- Rol debe ser: "admin", "auditor" o "user"
- Area es requerida

### 4. PUT /api/users/:id
Actualiza un usuario existente.

**Parameters:**
- `id` (string, UUID): ID del usuario

**Body:** (todos los campos son opcionales)
```json
{
  "email": "nuevo@empresa.com",
  "nombre": "Nombre Actualizado",
  "rol": "auditor",
  "area": "Nueva Área",
  "activo": true,
  "contrasenha": "newpassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Usuario actualizado correctamente",
  "data": { ... usuario actualizado ... }
}
```

### 5. DELETE /api/users/:id
Elimina un usuario del sistema.

**Parameters:**
- `id` (string, UUID): ID del usuario

**Response:**
```json
{
  "success": true,
  "message": "Usuario eliminado correctamente"
}
```

### 6. PATCH /api/users/:id/toggle-status
Activa o desactiva un usuario (invierte el estado actual).

**Parameters:**
- `id` (string, UUID): ID del usuario

**Response:**
```json
{
  "success": true,
  "message": "Usuario activado correctamente",
  "data": { ... usuario con nuevo estado ... }
}
```

## Códigos de Error

- `200`: Operación exitosa
- `201`: Recurso creado exitosamente
- `400`: Solicitud inválida (error de validación)
- `404`: Usuario no encontrado
- `500`: Error del servidor

## Instalación en Supabase

1. Abre la consola SQL de Supabase
2. Copia y ejecuta el contenido de `migrations/001_create_users_table.sql`
3. Verifica que la tabla `users` fue creada correctamente

## Variables de Entorno

Asegúrate de tener en tu `.env`:
```
SUPABASE_URL=tu_supabase_url
SUPABASE_KEY=tu_supabase_key
```

## Ejemplo de Uso (JavaScript/Fetch)

```javascript
// Crear usuario
const newUser = {
  email: "juan@empresa.com",
  nombre: "Juan Pérez",
  contrasenha: "password123",
  rol: "auditor",
  area: "Auditoría"
};

const response = await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(newUser)
});

const result = await response.json();
console.log(result);

// Obtener todos los usuarios
const allUsers = await fetch('/api/users').then(r => r.json());
console.log(allUsers.data);

// Actualizar usuario
const updateData = { nombre: "Juan Carlos Pérez" };
const updated = await fetch(`/api/users/${userId}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(updateData)
}).then(r => r.json());

// Eliminar usuario
await fetch(`/api/users/${userId}`, { method: 'DELETE' });

// Cambiar estado
await fetch(`/api/users/${userId}/toggle-status`, { method: 'PATCH' });
```

## Roles de Usuario

- **admin**: Acceso total, puede crear/editar/eliminar usuarios
- **auditor**: Puede ver auditorías y crear hallazgos
- **user**: Usuario estándar con permisos básicos
