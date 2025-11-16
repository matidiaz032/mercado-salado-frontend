'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export const Navbar = () => {
  const router = useRouter();
  const { isAuthenticated, user, logout, isSeller, isBuyer, isAdmin } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo y enlaces principales */}
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">🛍️ Mercado Salado</span>
            </Link>

            <div className="hidden md:flex space-x-4">
              <Link
                href="/products"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Productos
              </Link>

              {isAuthenticated && isSeller && (
                <Link
                  href="/seller/dashboard"
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Mi Tienda
                </Link>
              )}

              {isAuthenticated && isBuyer && (
                <Link
                  href="/orders"
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Mis Pedidos
                </Link>
              )}

              {isAuthenticated && isAdmin && (
                <Link
                  href="/admin"
                  className="text-red-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Admin
                </Link>
              )}
            </div>
          </div>

          {/* Usuario y acciones */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-700 text-sm">
                    Hola, <span className="font-semibold">{user?.name}</span>
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      isSeller
                        ? 'bg-green-100 text-green-800'
                        : isBuyer
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {user?.role === 'seller'
                      ? '🏪 Vendedor'
                      : user?.role === 'buyer'
                      ? '🛒 Comprador'
                      : '👑 Admin'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                >
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Iniciar Sesión
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

