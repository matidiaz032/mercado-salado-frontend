import { fetchFromApi } from '@/services/serverApi';

// Tipo para la respuesta del endpoint
interface HealthResponse {
  status: string;
}

export default async function HealthPage() {
  let status: string | null = null;
  let error: string | null = null;

  try {
    // fetchFromApi retorna { status: 'ok' }
    const data = await fetchFromApi<HealthResponse>('/health');
    // Extraer la propiedad status del objeto
    status = data.status;
  } catch (err: any) {
    // Manejar el error sin lanzarlo
    error = err.message || 'Error al conectar con la API';
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">Estado del backend</h1>
        {status && <p className="text-green-600">✅ Conectado: {status}</p>}
        {error && <p className="text-red-600">❌ {error}</p>}
      </div>
    </div>
  );
}