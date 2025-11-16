import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types/user';

/**
 * Hook personalizado para manejar la autenticación y autorización
 */
export const useAuth = () => {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    checkAuth,
    clearError,
    isSeller,
    isBuyer,
    isAdmin,
    hasRole,
  } = useAuthStore();

  // Verificar autenticación al montar el componente
  useEffect(() => {
    if (token && !user) {
      checkAuth();
    }
  }, [token, user, checkAuth]);

  /**
   * Verifica si el usuario tiene alguno de los roles especificados
   */
  const hasAnyRole = (roles: UserRole[]): boolean => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  /**
   * Verifica si el usuario puede acceder a una funcionalidad específica
   * Los admins tienen acceso completo a todo
   */
  const canAccess = (requiredRole: UserRole | UserRole[]): boolean => {
    if (!isAuthenticated || !user) return false;
    
    // Los admins tienen acceso completo
    if (isAdmin()) return true;
    
    if (Array.isArray(requiredRole)) {
      return hasAnyRole(requiredRole);
    }
    
    return hasRole(requiredRole);
  };

  /**
   * Redirige al usuario según su rol después de autenticarse
   */
  const redirectAfterAuth = (router: any) => {
    const currentUser = useAuthStore.getState().user;
    if (currentUser?.role === 'seller') {
      router.push('/seller/dashboard');
    } else if (currentUser?.role === 'admin') {
      router.push('/');
    } else {
      router.push('/');
    }
  };

  return {
    // Estado
    user,
    token,
    isAuthenticated,
    isLoading,
    error,

    // Acciones
    login,
    register,
    logout,
    clearError,

    // Helpers de roles
    isSeller: isSeller(),
    isBuyer: isBuyer(),
    isAdmin: isAdmin(),
    hasRole,
    hasAnyRole,
    canAccess,
    redirectAfterAuth,
  };
};

