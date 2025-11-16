// 🎓 ARCHIVO DE PRÁCTICA - Crear tu propio Zustand Store
// Vamos a crear un store para un carrito de compras paso a paso

import { create } from 'zustand';
// TODO: Importa también el middleware persist cuando lo necesites
import { persist } from 'zustand/middleware';

// ========================================
// PASO 1: Define el tipo del estado
// ========================================
// Crea una interface llamada CartItem con:
// - id: number
// - name: string
// - price: number
// - quantity: number

// Tu código aquí:
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}


// ========================================
// PASO 2: Define la interface del Store
// ========================================
// Crea una interface CartState con:
// 
// DATOS:
// - items: CartItem[]  (array de items del carrito)
// - total: number      (precio total)
// - itemCount: number  (cantidad total de items)
//
// ACCIONES:
// - addItem: (item: Omit<CartItem, 'quantity'>) => void
// - removeItem: (id: number) => void
// - updateQuantity: (id: number, quantity: number) => void
// - clearCart: () => void
// - calculateTotal: () => void

// Tu código aquí:
interface CartState {
  // Datos
  items: CartItem[];
  total: number;
  itemCount: number;

  // Acciones
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  calculateTotal: () => void;
}


// ========================================
// PASO 3: Crea el Store
// ========================================
// Usa create<CartState>() para crear el store
// 
// Estado inicial:
// - items: []
// - total: 0
// - itemCount: 0

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      items: [],
      total: 0,
      itemCount: 0,

      // Implementa las acciones aquí
      addItem: (item) => {
        const { items } = get();
        const existingItem = items.find(i => i.id === item.id);

        if (existingItem) {
          // Incrementar quantity
          const newItems = items.map(i =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
          set({ items: newItems });
        } else {
          // Agregar nuevo item
          set({ items: [...items, { ...item, quantity: 1 }] });
        }

        // Recalcular
        get().calculateTotal();
      },

      removeItem: (id) => {
        const { items } = get();
        const newItems = items.filter(i => i.id !== id);
        set({ items: newItems });
        get().calculateTotal();
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        const { items } = get();
        const newItems = items.map(i =>
          i.id === id ? { ...i, quantity } : i
        );
        set({ items: newItems });
        get().calculateTotal();
      },

      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 });
      },

      calculateTotal: () => {
        const { items } = get();
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        set({ total, itemCount });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);


// ========================================
// PASO 4: Implementa addItem
// ========================================
// Esta función debe:
// 1. Verificar si el item ya existe (por id)
// 2. Si existe, aumentar quantity en 1
// 3. Si no existe, agregarlo con quantity: 1
// 4. Recalcular total y itemCount


// ========================================
// PASO 5: Implementa removeItem
// ========================================
// Elimina un item del carrito por su id y recalcula


// ========================================
// PASO 6: Implementa updateQuantity
// ========================================
// Actualiza la cantidad de un item específico
// Si quantity es 0, elimina el item



// ========================================
// PASO 7: Implementa clearCart
// ========================================
// Limpia todo el carrito


// ========================================
// PASO 8: Implementa calculateTotal
// ========================================
// Calcula el total sumando (price * quantity) de cada item
// y actualiza itemCount contando la cantidad total


// ========================================
// 🎯 BONUS: Agregar Persist
// ========================================
// Una vez que todo funcione, agrega persist middleware
// para que el carrito se guarde en localStorage

// import { persist } from 'zustand/middleware';
//
// export const useCartStore = create<CartState>()(
//   persist(
//     (set, get) => ({
//       // ... tu código aquí
//     }),
//     {
//       name: 'cart-storage',
//     }
//   )
// );


// ========================================
// 📝 NOTAS:
// ========================================
/*
Palabras clave importantes:

- create<Type>() - Crea el store
- set({ ... }) - Actualiza el estado
- get() - Obtiene el estado actual
- persist - Middleware para guardar en localStorage

Patrones comunes:
1. Para leer: const { items } = get();
2. tg Para actualizar: set({ items: nuevosItems });
3. Para llamar otra acción: get().calculateTotal();
*/


// ========================================
// ✅ SOLUCIÓN COMPLETA (no mires hasta intentar!)
// ========================================

/*

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;

  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  calculateTotal: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, Υ(get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (item) => {
        const { items } = get();
        const existingItem = items.find(i => i.id === item.id);

        if (existingItem) {
          const newItems = items.map(i =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
          set({ items: newItems });
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] });
        }

        get().calculateTotal();
      },

      removeItem: (id) => {
        const { items } = get();
        const newItems = items.filter(i => i.id !== id);
        set({ items: newItems });
        get().calculateTotal();
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        const { items } = get();
        const newItems = items.map(i =>
          i.id === id ? { ...i, quantity } : i
        );
        set({ items: newItems });
        get().calculateTotal();
      },

      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 });
      },

      calculateTotal: () => {
        const { items } = get();
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        set({ total, itemCount });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

*/

