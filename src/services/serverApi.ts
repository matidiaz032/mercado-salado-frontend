// Función para hacer peticiones GET en Server Components
export async function fetchFromApi<T>(endpoint: string): Promise<T> {
    // Validar que la variable de entorno esté definida
    const baseURL = process.env.API_URL || 'http://nginx/api';
    
    if (!baseURL) {
        throw new Error('API_URL no está definida en las variables de entorno');
    }
    
    // Asegurar que endpoint empiece con / y baseURL no termine con /
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const cleanBaseURL = baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL;
    const url = `${cleanBaseURL}${cleanEndpoint}`;
    
    try {
        console.log('Fetching from:', url); // Para debug
        
        const response = await fetch(url, {
            // Opciones importantes para Server Components
            cache: 'no-store', // No cachear en Server Components
        });
        
        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return response.json();
    } catch (error: any) {
        console.error('Error fetching from API:', {
            url,
            error: error.message,
            baseURL,
            endpoint
        });
        throw error;
    }
}