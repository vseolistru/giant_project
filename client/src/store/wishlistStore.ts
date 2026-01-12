import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WishlistItem {
  id: string;
  name: string;
  price: string;
  slug: string;
  image: string;
  inStock: boolean;
  country: string;
  rating: number;
  // любые другие данные, которые нужны для отображения
}

interface WishlistState {
  items: WishlistItem[];
  addWish: (item: WishlistItem) => void;
  removeWish: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  clear: () => void;
  // Если пользователь залогинен — синхронизация с бэком
  setItems: (items: WishlistItem[]) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addWish: (item) => {
        const { items } = get();
        if (!items.some((i) => i.id === item.id)) {
          set({ items: [...items, item] });
        }
      },

      removeWish: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },

      isInWishlist: (id) => {
        return get().items.some((i) => i.id === id);
      },

      clear: () => set({ items: [] }),

      setItems: (items) => set({ items }),
    }),
    {
      name: 'wishlist-storage', // сохраняется в localStorage
    }
  )
);