'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types/user';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole | UserRole[];
  redirectTo?: string;
}

/**
 * Componente para proteger rutas que requieren autenticación
 * y/o roles específicos
 */
export const ProtectedRoute = ({
  children,
  requiredRole,
  redirectTo = '/login',
}: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading, canAccess, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Esperar a que termine de cargar
    if (isLoading) return;

    // Si no está autenticado, redirigir al login
    if (!isAuthenticated) {
      router.push(redirectTo);
      return;
    }

    // Si se especificó un rol requerido, verificar
    // Los admins tienen acceso completo, así que no necesitan verificación adicional
    if (requiredRole && !isAdmin) {
      const hasPermission = canAccess(requiredRole);
      
      if (!hasPermission) {
        // Redirigir a página de acceso denegado o home
        router.push('/unauthorized');
      }
    }
  }, [isAuthenticated, isLoading, requiredRole, router, redirectTo, canAccess, isAdmin]);

  // Mostrar loading mientras verifica
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado, no mostrar nada (se redirigirá)
  if (!isAuthenticated) {
    return null;
  }

  // Si requiere un rol específico y no lo tiene (y no es admin), no mostrar nada
  // Los admins tienen acceso completo
  if (requiredRole && !isAdmin && !canAccess(requiredRole)) {
    return null;
  }

  // Usuario autenticado y con permisos correctos
  return <>{children}</>;
};

