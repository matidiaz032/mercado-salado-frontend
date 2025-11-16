# 🛍️ Mercado Salado - Frontend

**Mercado Salado** es una plataforma de ecommerce mayorista pensada para reemplazar o complementar ferias informales, brindando una alternativa digital, segura y legal para vendedores y revendedores de ropa en Argentina.

Este es el frontend de la aplicación, desarrollado con Next.js y React.

## 🚀 Objetivo

Ofrecer una plataforma rápida, sencilla y de bajo costo para que pequeños productores y revendedores puedan:

- Vender ropa mayorista sin alquilar un puesto ni viajar.
- Realizar entregas por correo, encuentros por geolocalización o envíos estilo "Uber".
- Operar con mayor seguridad y formalización progresiva.
- Emitir pagos electrónicos y evitar riesgos de manejo de efectivo.

---

## 🧱 Arquitectura

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **UI Library:** React 19
- **State Management:** Zustand
- **Formularios:** React Hook Form
- **HTTP Client:** Axios
- **Estilos:** Tailwind CSS
- **Backend API:** Laravel (PHP)

---

## 📦 Funcionalidades Implementadas

- ✅ Sistema de autenticación (login/registro)
- ✅ Sistema de roles (comprador/vendedor/admin)
- ✅ Formulario de registro con selección de rol usando react-hook-form
- ✅ Protección de rutas según rol
- ✅ Condicionamiento de vistas según rol
- ✅ Redirección automática según rol después de login/registro
- ✅ Servicios separados para comunicación con API (SSR/CSR)
- ✅ Manejo de estado global con Zustand

---

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 20 o superior
- npm, yarn, pnpm o bun

### Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/matidiaz032/mercado-salado-frontend.git
cd mercado-salado-frontend
```

2. Instalar dependencias:
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. Configurar variables de entorno:

Crear un archivo `.env.local` en la raíz del proyecto:

```env
# Para Client Components (desde el navegador)
NEXT_PUBLIC_API_URL=http://localhost:8080/api

# Para Server Components (desde el servidor)
API_URL=http://nginx/api
```

**Nota:** Si usas Docker, `API_URL` debe apuntar al nombre del servicio (ej: `nginx`). Si ejecutas localmente, usa `http://localhost:8080/api`.

4. Ejecutar el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

5. Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

---

## 📂 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── login/             # Página de login
│   ├── register/          # Página de registro
│   ├── products/          # Página de productos
│   ├── seller/            # Rutas de vendedor
│   │   └── dashboard/     # Dashboard de vendedor
│   ├── health/            # Health check (Server Component)
│   └── page.tsx           # Página principal
├── components/            # Componentes reutilizables
│   ├── auth/             # Componentes de autenticación
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   ├── Navbar.tsx        # Barra de navegación
│   └── ProtectedRoute.tsx # Componente para proteger rutas
├── hooks/                 # Custom hooks
│   └── useAuth.ts        # Hook de autenticación
├── services/             # Servicios de API
│   ├── api.ts           # Cliente axios (Client Components)
│   ├── serverApi.ts     # Cliente fetch (Server Components)
│   └── authService.ts   # Servicio de autenticación
├── store/               # Estado global (Zustand)
│   └── authStore.ts    # Store de autenticación
└── types/               # Tipos TypeScript
    └── user.ts          # Tipos de usuario y autenticación
```

---

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo en puerto 3000

# Producción
npm run build        # Construye la aplicación para producción
npm run start        # Inicia el servidor de producción

# Calidad de código
npm run lint         # Ejecuta ESLint
```

---

## 🔐 Autenticación y Roles

El sistema implementa tres roles:

- **Comprador (buyer):** Puede ver productos y realizar pedidos
- **Vendedor (seller):** Puede publicar y gestionar productos
- **Administrador (admin):** Acceso completo a todas las funcionalidades

### Uso del Hook useAuth

```typescript
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { 
    user, 
    isAuthenticated, 
    isSeller, 
    isBuyer, 
    isAdmin,
    login, 
    logout,
    canAccess 
  } = useAuth();

  if (!isAuthenticated) {
    return <div>Debes iniciar sesión</div>;
  }

  return (
    <div>
      <h1>Bienvenido, {user?.name}</h1>
      {isSeller && <button>Publicar Producto</button>}
      {isBuyer && <button>Ver Mis Pedidos</button>}
    </div>
  );
}
```

### Proteger Rutas

```typescript
import { ProtectedRoute } from '@/components/ProtectedRoute';

// Solo usuarios autenticados
<ProtectedRoute>
  <MiComponente />
</ProtectedRoute>

// Solo vendedores
<ProtectedRoute requiredRole="seller">
  <PanelVendedor />
</ProtectedRoute>
```

---

## 🌐 Comunicación con la API

### Client Components (axios)

Para componentes que usan `'use client'`:

```typescript
import api from '@/services/api';
import { authService } from '@/services/authService';

// Usar el servicio
const response = await authService.register(data);
```

### Server Components (fetch)

Para componentes sin `'use client'`:

```typescript
import { fetchFromApi } from '@/services/serverApi';

export default async function MyPage() {
  const data = await fetchFromApi<MyType>('/endpoint');
  return <div>{data}</div>;
}
```

---

## 📅 Roadmap

Podés ver el estado actual del desarrollo en la pestaña **Projects**:  
📌 [Ver proyecto de tareas](https://github.com/matidiaz032/mercado-salado-frontend/projects)

---

## 📂 Estructura de Ramas

Este proyecto utiliza una estrategia basada en Git Flow simplificado.

### 🔀 Ramas Principales

- **main:** Rama de producción. Contiene únicamente código estable, testeado y listo para deploy.

### 🧩 Ramas Auxiliares

- **feature/***: Para nuevas funcionalidades.
  - Ejemplo: `feature/roles-y-autenticacion`, `feature/catalogo-productos`

- **fix/***: Para correcciones pequeñas, errores no críticos o bugs menores.
  - Ejemplo: `fix/validacion-formulario`, `fix/redireccion-login`

- **hotfix/***: Para errores urgentes en producción que requieren solución inmediata.
  - Ejemplo: `hotfix/error-autenticacion`

### 🧭 Flujo General

1. Se crea una rama `feature/` desde `main`.
2. Se trabaja y se testea localmente.
3. Se hace pull request a `main`.
4. Se mergea después de revisión.

### 💡 Recomendaciones

- Nombrar las ramas en minúsculas y con guiones.
- Siempre escribir una descripción clara en el PR.
- Usar commits atómicos, breves y descriptivos.

---

## 🧠 Inspiración

Este proyecto surge como respuesta a la necesidad real de digitalizar el comercio informal y mayorista argentino, ofreciendo una herramienta más segura, accesible y moderna que las ferias tradicionales.

---

## 🤝 Contribuciones

Actualmente el proyecto está en fase de desarrollo MVP.  
En el futuro se aceptarán PRs con mejoras y sugerencias.

---

## ⚖️ Licencia

MIT
