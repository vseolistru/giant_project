// src/store/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '../types';

interface CartState {
  items: CartItem[];
  totalItems: number;       // ← автоматически обновляется
  totalAmount: number;      // ← устанавливается вручную (из корзины)
  
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string, size: string, color: string) => void;
  updateQuantity: (id: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  setTotalAmount: (amount: number) => void; // ← метод для установки итоговой суммы
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      totalItems: 0,
      totalAmount: 0,

      addItem: (productItem) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) =>
              item.id === productItem.id &&
              item.selectedSize === productItem.selectedSize &&
              item.selectedColor === productItem.selectedColor
          );

          let newItems: CartItem[];
          if (existingItem) {
            newItems = state.items.map((item) =>
              item.id === productItem.id &&
              item.selectedSize === productItem.selectedSize &&
              item.selectedColor === productItem.selectedColor
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          } else {
            newItems = [...state.items, { ...productItem, quantity: 1 }];
          }

          const newTotalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
          return { items: newItems, totalItems: newTotalItems };
        });
      },

      removeItem: (id, size, color) => {
        set((state) => {
          const newItems = state.items.filter(
            (item) =>
              !(item.id === id && item.selectedSize === size && item.selectedColor === color)
          );
          const newTotalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
          return { items: newItems, totalItems: newTotalItems };
        });
      },

      updateQuantity: (id, size, color, quantity) => {
        if (quantity < 1) return;
        set((state) => {
          const newItems = state.items.map((item) =>
            item.id === id &&
            item.selectedSize === size &&
            item.selectedColor === color
              ? { ...item, quantity }
              : item
          );
          const newTotalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
          return { items: newItems, totalItems: newTotalItems };
        });
      },

      clearCart: () => set({ items: [], totalItems: 0, totalAmount: 0 }),

      setTotalAmount: (amount: number) => set({ totalAmount: amount }),
    }),
    {
      name: 'cart-storage',
    }
  )
);