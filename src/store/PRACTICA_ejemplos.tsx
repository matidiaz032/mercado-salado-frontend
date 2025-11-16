// 🎓 EJEMPLOS DE USO - Cómo usar Zustand Store en Componentes
// Este archivo muestra diferentes formas de usar el store que creaste

'use client';

import { useAuthStore } from './authStore';
// import { useCartStore } from './PRACTICA_cartStore';  // Cuando lo completes

// ========================================
// EJEMPLO 1: Leer Estado Simple
// ========================================
export function Ejemplo1_LeerEstado() {
  // Opción A: Destructurar todo
  const { user, isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) return <div>Cargando...</div>;
  if (!isAuthenticated) return <div>No estás logueado</div>;

  return (
    <div>
      <h1>Bienvenido, {user?.name}</h1>
      <p>Rol: {user?.role}</p>
    </div>
  );
}

// ========================================
// EJEMPLO 2: Usar Selectores (Optimizado)
// ========================================
export function Ejemplo2_Selectores() {
  // Solo trae lo que necesitas (mejor para performance)
  const user = useAuthStore((state) => state.user);
  const isSeller = useAuthStore((state) => state.isSeller());

  // Este componente solo se re-renderiza cuando 'user' cambia
  // NO se re-renderiza si cambia 'isLoading' o 'error'

  return (
    <div>
      {user && (
        <>
          <p>Usuario: {user.name}</p>
          {isSeller && <p>Eres vendedor</p>}
        </>
      )}
    </div>
  );
}

// ========================================
// EJEMPLO 3: Ejecutar Acciones
// ========================================
export function Ejemplo3_Acciones() {
  // Obtener la función login
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);

  const handleLogin = async () => {
    try {
      await login({
        email: 'usuario@example.com',
        password: 'password123'
      });
      alert('¡Login exitoso!');
    } catch (err) {
      alert('Error al hacer login');
    }
  };

  return (
    <div>
      <button onClick={handleLogin} disabled={isLoading}>
        {isLoading ? 'Cargando...' : 'Iniciar Sesión'}
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}

// ========================================
// EJEMPLO 4: Múltiples Acciones
// ========================================
export function Ejemplo4_MultiplesAcciones() {
  // Puedes obtener múltiples acciones
  const { login, logout, clearError } = useAuthStore();

  const handleQuickLogin = async () => {
    try {
      await login({
        email: 'test@test.com',
        password: 'test123'
      });
    } catch {
      // Si hay error, lo limpiamos después de 3 segundos
      setTimeout(() => clearError(), 3000);
    }
  };

  return (
    <div>
      <button onClick={handleQuickLogin}>Login Rápido</button>
      <button onClick={logout}>Cerrar Sesión</button>
    </div>
  );
}

// ========================================
// EJEMPLO 5: Condicionales con Store
// ========================================
export function Ejemplo5_Condicionales() {
  const { isAuthenticated, isSeller, isBuyer, user } = useAuthStore();

  if (!isAuthenticated) {
    return <div>Debes iniciar sesión</div>;
  }

  return (
    <div>
      <h2>Panel de Usuario</h2>

      {isSeller && (
        <div className="seller-panel">
          <h3>Panel de Vendedor</h3>
          <button>Agregar Producto</button>
          <button>Ver Mis Ventas</button>
        </div>
      )}

      {isBuyer && (
        <div className="buyer-panel">
          <h3>Panel de Comprador</h3>
          <button>Ver Mis Pedidos</button>
          <button>Ver Favoritos</button>
        </div>
      )}

      <div>
        <p>Usuario: {user?.name}</p>
        <p>Email: {user?.email}</p>
      </div>
    </div>
  );
}

// ========================================
// EJEMPLO 6: useEffect con Store
// ========================================
import { useEffect } from 'react';

export function Ejemplo6_useEffect() {
  const { checkAuth, isAuthenticated } = useAuthStore();

  // Verificar autenticación al cargar el componente
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (!isAuthenticated) {
    return <div>Cargando autenticación...</div>;
  }

  return <div>Ya estás autenticado!</div>;
}

// ========================================
// EJEMPLO 7: Formulario con Store
// ========================================
import { useState } from 'react';

export function Ejemplo7_Formulario() {
  const { register, isLoading, error } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await register({
        ...formData,
        role: 'buyer'
      });
      alert('¡Registro exitoso!');
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nombre"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
      />
      <input
        type="password"
        placeholder="Confirmar Contraseña"
        value={formData.password_confirmation}
        onChange={(e) =>
          setFormData({ ...formData, password_confirmation: e.target.value })
        }
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Registrando...' : 'Registrarse'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

// ========================================
// 💡 TIPS FINALES:
// ========================================
/*
1. Siempre usa selectores cuando solo necesitas algunas propiedades:
   ✅ const user = useAuthStore(state => state.user);
   ❌ const store = useAuthStore(); // Trae todo

2. Las acciones siempre son funciones estables (no cambian), 
   puedes usarlas sin problemas en useEffect dependencies

3. El estado se actualiza reactivamente:
   - Si cambias el estado en un componente
   - Todos los demás componentes se actualizan automáticamente

4. Puedes usar múltiples stores:
   const user = useAuthStore(state => state.user);
   const cart = useCartStore(state => state.items);

5. El store es global, pero puedes limitar el acceso usando selectores
*/



