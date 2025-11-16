// 🎓 ARCHIVO DE PRÁCTICA - Crear tu propio Hook Personalizado
// Vamos a crear un hook useCart que envuelva el cartStore que creaste antes

import { useEffect } from 'react';
// TODO: Importa tu useCartStore cuando lo tengas listo
// import { useCartStore } from '@/store/PRACTICA_cartStore';

// ========================================
// EJERCICIO 1: Crear el hook básico
// ========================================
// Crea un hook llamado useCart que:
// 1. Obtenga todo del cartStore
// 2. Retorne una API limpia y simple

// export const useCart = () => {
//   // Obtener todo del store
//   const {
//     items,
//     total,
//     itemCount,
//     addItem,
//     removeItem,
//     updateQuantity,
//     clearCart,
//   } = useCartStore();

//   // Retornar una API limpia
//   return {
//     items,
//     total,
//     itemCount,
//     addItem,
//     removeItem,
//     updateQuantity,
//     clearCart,
//   };
// };


// ========================================
// EJERCICIO 2: Agregar Helpers Útiles
// ========================================
// Agrega funciones helper útiles:
//
// 1. isEmpty: boolean - verifica si el carrito está vacío
// 2. hasItem: (id: number) => boolean - verifica si tiene un item específico
// 3. getItemQuantity: (id: number) => number - obtiene la cantidad de un item
// 4. getItemTotal: (id: number) => number - obtiene el subtotal de un item (price * quantity)

// export const useCart = () => {
//   const {
//     items,
//     total,
//     itemCount,
//     addItem,
//     removeItem,
//     updateQuantity,
//     clearCart,
//   } = useCartStore();

//   // Helpers
//   const isEmpty = items.length === 0;

//   const hasItem = (id: number): boolean => {
//     return items.some(item => item.id === id);
//   };

//   const getItemQuantity = (id: number): number => {
//     const item = items.find(i => i.id === id);
//     return item?.quantity || 0;
//   };

//   const getItemTotal = (id: number): number => {
//     const item = items.find(i => i.id === id);
//     return item ? item.price * item.quantity : 0;
//   };

//   return {
//     // Estado
//     items,
//     total,
//     itemCount,
//     isEmpty,  // ← Nuevo

//     // Acciones
//     addItem,
//     removeItem,
//     updateQuantity,
//     clearCart,

//     // Helpers
//     hasItem,
//     getItemQuantity,
//     getItemTotal,
//   };
// };


// ========================================
// EJERCICIO 3: Agregar useEffect (Side Effects)
// ========================================
// Agrega un useEffect que:
// - Se ejecute cuando cambian los items
// - Guarde un mensaje en localStorage con el itemCount
// - (Esto es solo para práctica, el persist ya lo hace)

// export const useCart = () => {
//   // ... código anterior ...

//   useEffect(() => {
//     // Guardar mensaje en localStorage
//     localStorage.setItem('lastCartUpdate', `Carrito actualizado: ${itemCount} items`);
//   }, [itemCount]);

//   // ... resto del código ...
// };


// ========================================
// EJERCICIO 4: Agregar Formateadores
// ========================================
// Agrega funciones para formatear valores:
//
// 1. formattedTotal: string - total formateado como "$1,234.56"
// 2. formattedItemTotal: (id: number) => string - subtotal de un item formateado

// const formatPrice = (price: number): string => {
//   return new Intl.NumberFormat('es-AR', {
//     style: 'currency',
//     currency: 'ARS',
//   }).format(price);
// };

// export const useCart = () => {
//   // ... código anterior ...

//   const formattedTotal = formatPrice(total);

//   const formattedItemTotal = (id: number): string => {
//     return formatPrice(getItemTotal(id));
//   };

//   return {
//     // ... código anterior ...
//     formattedTotal,
//     formattedItemTotal,
//   };
// };


// ========================================
// EJERCICIO 5: Agregar Validaciones
// ========================================
// Agrega validaciones antes de ejecutar acciones:
//
// 1. Validar que addItem no agregue items duplicados con misma ID pero diferente precio
// 2. Validar que updateQuantity no permita cantidades negativas

// export const useCart = () => {
//   // ... código anterior ...

//   const safeAddItem = (item: Omit<CartItem, 'quantity'>) => {
//     const existingItem = items.find(i => i.id === item.id);
//     
//     if (existingItem && existingItem.price !== item.price) {
//       console.warn('Item ya existe con diferente precio');
//       return;
//     }
//     
//     addItem(item);
//   };

//   const safeUpdateQuantity = (id: number, quantity: number) => {
//     if (quantity < 0) {
//       console.warn('La cantidad no puede ser negativa');
//       return;
//     }
//     
//     updateQuantity(id, quantity);
//   };

//   return {
//     // ... código anterior ...
//     addItem: safeAddItem,
//     updateQuantity: safeUpdateQuantity,
//   };
// };


// ========================================
// 🎯 BONUS: Hook Completo con Todo
// ========================================
// Combina todos los ejercicios en un hook completo y robusto


// ========================================
// 📝 NOTAS:
// ========================================
/*
Conceptos importantes:

1. ENCAPSULACIÓN:
   - El hook oculta la complejidad del store
   - Los componentes no necesitan saber cómo funciona internamente

2. SIDE EFFECTS:
   - useEffect para lógica que se ejecuta automáticamente
   - Útil para validaciones, sincronizaciones, etc.

3. HELPERS:
   - Funciones útiles que agregan valor
   - Simplifican el código en los componentes

4. VALIDACIONES:
   - Validar antes de ejecutar acciones
   - Prevenir errores y comportamientos inesperados

5. FORMATEADORES:
   - Transformar datos para mostrar al usuario
   - Centralizar lógica de formato
*/


// ========================================
// ✅ SOLUCIÓN COMPLETA (no mires hasta intentar!)
// ========================================

/*

import { useEffect } from 'react';
import { useCartStore } from '@/store/PRACTICA_cartStore';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
  }).format(price);
};

export const useCart = () => {
  const {
    items,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCartStore();

  // Helpers
  const isEmpty = items.length === 0;

  const hasItem = (id: number): boolean => {
    return items.some(item => item.id === id);
  };

  const getItemQuantity = (id: number): number => {
    const item = items.find(i => i.id === id);
    return item?.quantity || 0;
  };

  const getItemTotal = (id: number): number => {
    const item = items.find(i => i.id === id);
    return item ? item.price * item.quantity : 0;
  };

  // Formateadores
  const formattedTotal = formatPrice(total);

  const formattedItemTotal = (id: number): string => {
    return formatPrice(getItemTotal(id));
  };

  // Validaciones y acciones seguras
  const safeAddItem = (item: Omit<CartItem, 'quantity'>) => {
    const existingItem = items.find(i => i.id === item.id);
    
    if (existingItem && existingItem.price !== item.price) {
      console.warn('Item ya existe con diferente precio');
      return;
    }
    
    addItem(item);
  };

  const safeUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 0) {
      console.warn('La cantidad no puede ser negativa');
      return;
    }
    
    updateQuantity(id, quantity);
  };

  // Side effect: guardar mensaje en localStorage
  useEffect(() => {
    localStorage.setItem('lastCartUpdate', `Carrito actualizado: ${itemCount} items`);
  }, [itemCount]);

  return {
    // Estado
    items,
    total,
    itemCount,
    isEmpty,

    // Acciones
    addItem: safeAddItem,
    removeItem,
    updateQuantity: safeUpdateQuantity,
    clearCart,

    // Helpers
    hasItem,
    getItemQuantity,
    getItemTotal,

    // Formateadores
    formattedTotal,
    formattedItemTotal,
  };
};

*/

