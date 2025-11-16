'use client';

import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/hooks/useAuth';

export default function ProductsPage() {
  const { isAdmin,isSeller } = useAuth();
  const canCreateProduct = isAdmin || isSeller;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Productos</h1>
            {canCreateProduct && (
              <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                + Publicar Producto
              </button>
            )}
          </div>
        </main>
      </div>
    </>
  );
}