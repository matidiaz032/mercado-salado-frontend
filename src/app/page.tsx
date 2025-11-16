'use client';

import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function Home() {
  const { isAuthenticated, user, isSeller } = useAuth();

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              🛍️ Mercado Salado
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Plataforma de ecommerce mayorista para reemplazar ferias informales
            </p>
          </div>

          {isAuthenticated ? (
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                ¡Bienvenido, {user?.name}! 👋
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link
                  href="/products"
                  className="block p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                >
                  <div className="text-3xl mb-2">📦</div>
                  <h3 className="text-lg font-semibold text-gray-800">Ver Productos</h3>
                  <p className="text-gray-600 text-sm">
                    Explora nuestro catálogo de productos mayoristas
                  </p>
                </Link>

                {isSeller ? (
                  <Link
                    href="/seller/dashboard"
                    className="block p-6 bg-green-50 rounded-lg hover:bg-green-100 transition"
                  >
                    <div className="text-3xl mb-2">🏪</div>
                    <h3 className="text-lg font-semibold text-gray-800">Mi Tienda</h3>
                    <p className="text-gray-600 text-sm">
                      Gestiona tus productos y ventas
                    </p>
                  </Link>
                ) : (
                  <Link
                    href="/orders"
                    className="block p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
                  >
                    <div className="text-3xl mb-2">🛒</div>
                    <h3 className="text-lg font-semibold text-gray-800">Mis Pedidos</h3>
                    <p className="text-gray-600 text-sm">
                      Revisa el estado de tus compras
                    </p>
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 mb-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Comienza a vender o comprar
              </h2>
              <p className="text-gray-600 mb-6">
                Únete a nuestra plataforma como vendedor o comprador
              </p>
              <div className="flex gap-4 justify-center">
                <Link
                  href="/register"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded transition duration-200"
                >
                  Registrarse
                </Link>
                <Link
                  href="/login"
                  className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded transition duration-200"
                >
                  Iniciar Sesión
                </Link>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Envíos Flexibles</h3>
              <p className="text-gray-600 text-sm">
                Correo, punto de encuentro o envío directo
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Pagos Seguros</h3>
              <p className="text-gray-600 text-sm">
                Integración con MercadoPago
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Sistema de Reputación</h3>
              <p className="text-gray-600 text-sm">
                Califica y compra con confianza
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/health"
              className="text-blue-500 hover:text-blue-700 text-sm"
            >
              Ver estado del backend →
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
