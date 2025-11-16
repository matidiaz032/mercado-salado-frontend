# 🎨 Sistema de Roles - Frontend

## 📁 Estructura de Archivos Creados

```
mercado-salado-frontend/src/
├── types/
│   └── user.ts                          # Tipos TypeScript para User y Auth
├── store/
│   └── authStore.ts                     # Store de Zustand para autenticación
├── hooks/
│   └── useAuth.ts                       # Hook personalizado para auth
├── components/
│   ├── Navbar.tsx                       # Navbar con opciones por rol
│   ├── ProtectedRoute.tsx               # HOC para proteger rutas
│   └── auth/
│       ├── LoginForm.tsx                # Formulario de login
│       └── RegisterForm.tsx             # Formulario de registro con roles
└── app/
    ├── page.tsx                         # Home adaptativo por rol
    ├── login/page.tsx                   # Página de login
    ├── register/page.tsx                # Página de registro
    ├── unauthorized/page.tsx            # Página de acceso denegado
    └── seller/
        └── dashboard/page.tsx           # Dashboard de vendedor (protegido)
```

## 🚀 Inicio Rápido

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 3. Iniciar Desarrollo

```bash
npm run dev
```

Visita: `http://localhost:3000`

## 💡 Ejemplos de Uso

### Usar el hook useAuth

```typescript
'use client';

import { useAuth } from '@/hooks/useAuth';

export default function MyComponent() {
  const { 
    user,              // Usuario actual
    isAuthenticated,   // ¿Está autenticado?
    isSeller,          // ¿Es vendedor?
    isBuyer,           // ¿Es comprador?
    isAdmin,           // ¿Es admin?
    login,             // Función para login
    logout,            // Función para logout
    canAccess          // Verificar acceso
  } = useAuth();

  // Renderizado condicional
  if (!isAuthenticated) {
    return <div>Debes iniciar sesión</div>;
  }

  return (
    <div>
      <h1>Bienvenido, {user?.name}</h1>
      {isSeller && <button>Crear Producto</button>}
      {isBuyer && <button>Ver Mis Pedidos</button>}
      {isAdmin && <button>Panel Admin</button>}
    </div>
  );
}
```

### Proteger una Página Completa

```typescript
// app/vendedor/productos/page.tsx
'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function VendedorProductosPage() {
  return (
    <ProtectedRoute requiredRole="seller">
      <div>
        <h1>Mis Productos</h1>
        {/* Solo vendedores pueden ver esto */}
      </div>
    </ProtectedRoute>
  );
}
```

### Proteger con Múltiples Roles

```typescript
<ProtectedRoute requiredRole={['seller', 'admin']}>
  <AdminPanel />
</ProtectedRoute>
```

### Verificar Permisos en Componentes

```typescript
const { canAccess } = useAuth();

// Verificar un solo rol
if (canAccess('seller')) {
  // Mostrar algo solo para vendedores
}

// Verificar múltiples roles
if (canAccess(['seller', 'admin'])) {
  // Mostrar algo para vendedores o admins
}
```

## 🔐 Autenticación

### Login

```typescript
const { login } = useAuth();

try {
  await login({
    email: 'usuario@example.com',
    password: 'password123'
  });
  // Redirigir después del login exitoso
  router.push('/');
} catch (error) {
  console.error('Error al iniciar sesión');
}
```

### Registro

```typescript
const { register } = useAuth();

try {
  await register({
    name: 'Juan Pérez',
    email: 'juan@example.com',
    password: 'password123',
    password_confirmation: 'password123',
    role: 'seller' // 'buyer' o 'seller'
  });
  router.push('/');
} catch (error) {
  console.error('Error al registrarse');
}
```

### Logout

```typescript
const { logout } = useAuth();

logout();
router.push('/login');
```

## 🎨 Componentes UI

### Navbar

El componente `Navbar` muestra automáticamente:
- Opciones de navegación según el rol
- Badge visual del rol del usuario
- Botón de logout si está autenticado
- Botones de login/registro si no está autenticado

```typescript
import { Navbar } from '@/components/Navbar';

export default function Layout() {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
```

### LoginForm

```typescript
import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginForm />
    </div>
  );
}
```

### RegisterForm

```typescript
import { RegisterForm } from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <RegisterForm />
    </div>
  );
}
```

## 🔄 Persistencia

El estado de autenticación se persiste automáticamente en `localStorage` usando Zustand persist middleware:

- Token JWT guardado en `localStorage`
- Estado de usuario persistido entre recargas
- Verificación automática al montar la aplicación

## 🎯 Roles Disponibles

| Rol | Valor | Descripción | Permisos |
|-----|-------|-------------|----------|
| 🛒 Comprador | `buyer` | Usuario que compra productos | Ver productos, crear pedidos |
| 🏪 Vendedor | `seller` | Usuario que vende productos | Todo lo de comprador + gestionar productos |
| 👑 Admin | `admin` | Administrador | Acceso completo |

## 🧪 Testing Manual

### Test 1: Registro como Vendedor
1. Ir a `/register`
2. Seleccionar el botón "🏪 Vendedor"
3. Completar formulario
4. Verificar redirect a home
5. Verificar badge "Vendedor" en navbar
6. Verificar acceso a `/seller/dashboard`

### Test 2: Registro como Comprador
1. Ir a `/register`
2. Seleccionar "🛒 Comprador"
3. Completar formulario
4. Verificar que NO puede acceder a `/seller/dashboard`
5. Debe redirigir a `/unauthorized`

### Test 3: Protección de Rutas
1. Sin autenticación, intentar acceder a `/seller/dashboard`
2. Debe redirigir a `/login`
3. Login como comprador
4. Intentar acceder a `/seller/dashboard`
5. Debe redirigir a `/unauthorized`

## 📦 Dependencias Utilizadas

- `zustand` - State management
- `react-hook-form` - Manejo de formularios
- `axios` - Cliente HTTP
- `next/navigation` - Navegación de Next.js

## 🐛 Troubleshooting

### El token no se guarda
- Verificar que localStorage esté habilitado
- Revisar consola del navegador
- Verificar que la API devuelva el token correctamente

### La ruta protegida no funciona
- Verificar que el usuario esté autenticado
- Revisar el rol del usuario en consola: `console.log(user.role)`
- Verificar que el middleware esté configurado correctamente

### Error de CORS
- Verificar configuración de CORS en Laravel
- Agregar dominio frontend a la whitelist

## 📚 Recursos

- [Zustand Docs](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com/)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/)

---

✅ **Implementación completada para Issue #50**

