'use client';

import { Navbar } from '@/components/Navbar';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';

export default function SellerDashboardPage() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <ProtectedRoute requiredRole="seller">
        <div className="min-h-screen bg-gray-100 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Panel de Vendedor
              </h1>
              <p className="text-gray-600">
                Bienvenido, <span className="font-semibold">{user?.name}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Productos Activos</p>
                    <p className="text-3xl font-bold text-blue-600">0</p>
                  </div>
                  <div className="text-4xl">📦</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Ventas Totales</p>
                    <p className="text-3xl font-bold text-green-600">$0</p>
                  </div>
                  <div className="text-4xl">💰</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Pedidos Pendientes</p>
                    <p className="text-3xl font-bold text-orange-600">0</p>
                  </div>
                  <div className="text-4xl">📋</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Mis Productos</h2>
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition duration-200">
                  + Agregar Producto
                </button>
              </div>
              <div className="text-center text-gray-500 py-8">
                <p className="text-4xl mb-4">📦</p>
                <p>Aún no tienes productos publicados</p>
              </div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    </>
  );
}

