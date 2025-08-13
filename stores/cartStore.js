import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const items = [...get().items];
        const idx = items.findIndex(i => i.priceId === item.priceId);
        if (idx > -1) {
          items[idx].quantity += item.quantity || 1;
        } else {
          items.push({ ...item, quantity: item.quantity || 1 });
        }
        set({ items });
      },
      updateQty: (priceId, qty) => {
        const items = get().items.map(i => i.priceId === priceId ? { ...i, quantity: qty } : i)
          .filter(i => i.quantity > 0);
        set({ items });
      },
      removeItem: (priceId) => {
        const items = get().items.filter(i => i.priceId !== priceId);
        set({ items });
      },
      clearCart: () => {
        set({ items: [] });
      },
      getTotal: () => {
        return get().items.reduce((s, i) => s + (i.unit_amount || 0) * i.quantity, 0);
      }
    }),
    {
      name: 'ecom_cart_v1',
      storage: {
        getItem: (name) => {
          if (typeof window !== 'undefined') {
            return JSON.parse(localStorage.getItem(name) || 'null');
          }
          return null;
        },
        setItem: (name, value) => {
          if (typeof window !== 'undefined') {
            localStorage.setItem(name, JSON.stringify(value));
          }
        },
        removeItem: (name) => {
          if (typeof window !== 'undefined') {
            localStorage.removeItem(name);
          }
        },
      },
    }
  )
);
