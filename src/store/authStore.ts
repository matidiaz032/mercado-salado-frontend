import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/services/api';
import { register as registerService, login as loginService } from '@/services/authService';
import { User, AuthResponse, LoginCredentials, RegisterData } from '@/types/user';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Acciones
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  clearError: () => void;

  // Helpers de roles
  isSeller: () => boolean;
  isBuyer: () => boolean;
  isAdmin: () => boolean;
  hasRole: (role: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null });
        try {
          const data: AuthResponse = await loginService(credentials);
          
          // Guardar token en localStorage
          localStorage.setItem('token', data.token);
          
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error: any) {
          const errorMessage = error.response?.data?.error || 'Error al iniciar sesión';
          set({ 
            isLoading: false, 
            error: errorMessage,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true, error: null });
        try {
          const response: AuthResponse = await registerService(data);
          
          // Guardar token en localStorage
          localStorage.setItem('token', response.token);
          
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Error al registrarse';
          set({ 
            isLoading: false, 
            error: errorMessage,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      logout: () => {
        // Intentar invalidar el token en el servidor
        api.post('/logout').catch(() => {
          // Ignorar errores al hacer logout
        });

        // Limpiar localStorage
        localStorage.removeItem('token');
        
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      checkAuth: async () => {
        const token = localStorage.getItem('token');
        
        if (!token) {
          set({ isAuthenticated: false, user: null, token: null });
          return;
        }

        try {
          const { data } = await api.get<User>('/me');
          set({
            user: data,
            token,
            isAuthenticated: true,
            error: null,
          });
        } catch (error) {
          // Token inválido o expirado
          localStorage.removeItem('token');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
        }
      },

      clearError: () => set({ error: null }),

      // Helpers de roles
      isSeller: () => {
        const { user } = get();
        return user?.role === 'seller';
      },

      isBuyer: () => {
        const { user } = get();
        return user?.role === 'buyer';
      },

      isAdmin: () => {
        const { user } = get();
        return user?.role === 'admin';
      },

      hasRole: (role: string) => {
        const { user } = get();
        return user?.role === role;
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

