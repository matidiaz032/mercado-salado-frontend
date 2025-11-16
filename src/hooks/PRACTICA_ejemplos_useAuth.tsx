// 🎓 EJEMPLOS PRÁCTICOS - Cómo usar useAuth en Componentes Reales
// Estos son ejemplos de cómo aplicar useAuth en situaciones reales

'use client';

import { useState } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './useAuth';

// ========================================
// EJEMPLO 1: Componente que muestra info del usuario
// ========================================
export function Ejemplo1_UserInfo() {
  // Una sola línea obtiene todo lo que necesitas
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="animate-pulse">Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <div>Por favor inicia sesión</div>;
  }

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold">Información del Usuario</h2>
      <p><strong>Nombre:</strong> {user?.name}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <p><strong>Rol:</strong> {user?.role}</p>
    </div>
  );
}

// ========================================
// EJEMPLO 2: Navbar con lógica condicional
// ========================================
export function Ejemplo2_Navbar() {
  const router = useRouter();
  const { isAuthenticated, user, isSeller, isBuyer, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex justify-between items-center">
        <div>🛍️ Mercado Salado</div>
        
        <div className="flex gap-4">
          {isAuthenticated ? (
            <>
              <span>Hola, {user?.name}</span>
              
              {/* Opciones según el rol */}
              {isSeller && (
                <button onClick={() => router.push('/seller/dashboard')}>
                  Mi Tienda
                </button>
              )}
              
              {isBuyer && (
                <button onClick={() => router.push('/orders')}>
                  Mis Pedidos
                </button>
              )}
              
              <button onClick={() => {
                logout();
                router.push('/login');
              }}>
                Salir
              </button>
            </>
          ) : (
            <>
              <button onClick={() => router.push('/login')}>
                Iniciar Sesión
              </button>
              <button onClick={() => router.push('/register')}>
                Registrarse
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

// ========================================
// EJEMPLO 3: Dashboard con contenido según rol
// ========================================
export function Ejemplo3_RoleBasedDashboard() {
  const { user, isSeller, isBuyer, canAccess } = useAuth();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Bienvenido, {user?.name}
      </h1>

      {/* Panel de Vendedor */}
      {isSeller && (
        <section className="mb-8 p-4 bg-green-50 rounded">
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            🏪 Panel de Vendedor
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Agregar Producto
            </button>
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Ver Mis Ventas
            </button>
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Estadísticas
            </button>
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Configuración
            </button>
          </div>
        </section>
      )}

      {/* Panel de Comprador */}
      {isBuyer && (
        <section className="mb-8 p-4 bg-blue-50 rounded">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">
            🛒 Panel de Comprador
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Ver Productos
            </button>
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Mis Pedidos
            </button>
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Favoritos
            </button>
            <button className="p-4 bg-white rounded shadow hover:shadow-lg">
              Historial
            </button>
          </div>
        </section>
      )}

      {/* Opciones compartidas para vendedores y admins */}
      {canAccess(['seller', 'admin']) && (
        <section className="p-4 bg-yellow-50 rounded">
          <h2 className="text-xl font-bold text-yellow-800">
            Opciones Avanzadas
          </h2>
          <p className="text-sm text-gray-600">
            Estas opciones están disponibles solo para vendedores y administradores
          </p>
        </section>
      )}
    </div>
  );
}

// ========================================
// EJEMPLO 4: Formulario de Login con manejo de estados
// ========================================
export function Ejemplo4_LoginForm() {
  const router = useRouter();
  const { login, isLoading, error, clearError, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Redirigir si ya está autenticado
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError(); // Limpiar errores anteriores

    try {
      await login({ email, password });
      router.push('/'); // Redirigir después del login exitoso
    } catch (err) {
      // El error ya está en el store, no necesitamos hacer nada más
      console.error('Error al hacer login:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Iniciar Sesión</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
      </button>
    </form>
  );
}

// ========================================
// EJEMPLO 5: Protección de componente
// ========================================
export function Ejemplo5_ProtectedContent() {
  const { isAuthenticated, canAccess } = useAuth();

  // Si no está autenticado, mostrar mensaje
  if (!isAuthenticated) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Acceso Restringido</h2>
        <p className="text-gray-600 mb-4">
          Necesitas iniciar sesión para ver este contenido
        </p>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Ir a Login
        </button>
      </div>
    );
  }

  // Si no tiene el rol correcto, mostrar mensaje
  if (!canAccess('seller')) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Acceso Denegado</h2>
        <p className="text-gray-600">
          Esta sección es solo para vendedores
        </p>
      </div>
    );
  }

  // Contenido protegido
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Panel de Vendedor</h1>
      <p>Este contenido solo es visible para vendedores autenticados</p>
    </div>
  );
}

// ========================================
// EJEMPLO 6: Hook con verificación automática
// ========================================
export function Ejemplo6_AutoCheck() {
  // useAuth ya verifica automáticamente al montar
  // No necesitas hacer nada adicional
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Verificando autenticación...</div>;
  }

  if (!isAuthenticated) {
    return <div>No estás autenticado</div>;
  }

  return (
    <div>
      <p>Usuario verificado: {user?.name}</p>
      <p className="text-sm text-gray-500">
        Esta verificación se hizo automáticamente gracias al useAuth hook
      </p>
    </div>
  );
}

// ========================================
// EJEMPLO 7: Uso avanzado con múltiples verificaciones
// ========================================
export function Ejemplo7_Advanced() {
  const {
    user,
    isAuthenticated,
    isSeller,
    isBuyer,
    isAdmin,
    canAccess,
    hasRole,
    hasAnyRole,
  } = useAuth();

  // Ejemplo de lógica compleja
  const canEditProducts = canAccess(['seller', 'admin']);
  const canViewReports = hasAnyRole(['seller', 'admin']);
  const isOnlyBuyer = isBuyer && !isSeller && !isAdmin;

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-3xl font-bold">Panel de Control</h1>

      {/* Badges de roles */}
      <div className="flex gap-2">
        {isSeller && <span className="px-2 py-1 bg-green-500 text-white rounded">Vendedor</span>}
        {isBuyer && <span className="px-2 py-1 bg-blue-500 text-white rounded">Comprador</span>}
        {isAdmin && <span className="px-2 py-1 bg-red-500 text-white rounded">Admin</span>}
      </div>

      {/* Opciones según permisos */}
      <div className="grid grid-cols-2 gap-4">
        {canEditProducts && (
          <button className="p-4 bg-white border rounded hover:shadow">
            Editar Productos
          </button>
        )}

        {canViewReports && (
          <button className="p-4 bg-white border rounded hover:shadow">
            Ver Reportes
          </button>
        )}

        {isOnlyBuyer && (
          <button className="p-4 bg-white border rounded hover:shadow">
            Convertirse en Vendedor
          </button>
        )}
      </div>
    </div>
  );
}

// ========================================
// 💡 TIPS FINALES:
// ========================================
/*
1. Siempre usa useAuth en lugar de useAuthStore directamente:
   ✅ const { user, isSeller } = useAuth();
   ❌ const user = useAuthStore(state => state.user);

2. El hook ya maneja la verificación automática:
   - No necesitas llamar checkAuth() manualmente
   - Se ejecuta automáticamente cuando hay token pero no user

3. isSeller, isBuyer, isAdmin son booleanos directos:
   ✅ if (isSeller) { ... }
   ❌ if (isSeller()) { ... } // No funciona, ya es booleano

4. canAccess es tu mejor amigo para lógica compleja:
   ✅ if (canAccess(['seller', 'admin'])) { ... }
   ❌ if (isSeller || isAdmin) { ... } // Más verboso

5. El hook simplifica todo tu código:
   - Menos llamadas
   - Menos lógica repetida
   - Código más limpio y mantenible
*/

