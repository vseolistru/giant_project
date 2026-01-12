// src/store/ordersStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface OrderItem {
  id: string;
  name: string;
  price: string;
  priceNum: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  image?: string;
}
export interface orderPaymentStatus {
  orderDetails: string;
  orderStatus: string;
  paymentStatus: boolean;
}

export interface Order {
  id: string; // уникальный ID заказа (можно Date.now() или UUID)
  createdAt: string; // ISO-строка
  paymentMethod: string; // текстовое описание
  items: OrderItem[];
  orderPaymentStatus: orderPaymentStatus
  // Данные покупателя
  customer: {
    firstName: string;
    lastName: string;
    city: string;
    street: string;
    house: string;
    apartment: string;
    phone: string;
    email: string;
    comment: string;
  };

  // Доставка
  deliveryMethod: string;
  deliveryPrice: number;
}

interface OrdersState {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;
  clearOrders: () => void;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],

      addOrder: (orderData) => {
        const newOrder: Order = {
          id: `order-${Date.now()}`,
          createdAt: new Date().toISOString(),
          ...orderData,
        };
        set((state) => ({
          orders: [newOrder, ...state.orders], // новые заказы — в начало
        }));
      },

      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: 'orders-storage',
    }
  )
);