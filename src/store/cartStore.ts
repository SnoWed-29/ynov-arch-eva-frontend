import { create } from "zustand";

interface CartState {
  cart: any[];

  addToCart: (product: any) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],

  addToCart: (product) => {
    const existing = get().cart.find(
      (item) => item.product.id === product.id
    );

    if (existing) {
      set({
        cart: get().cart.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        ),
      });
    } else {
      set({
        cart: [...get().cart, { product, quantity: 1 }],
      });
    }
  },

  removeFromCart: (id) => {
    set({
      cart: get().cart.filter(
        (item) => item.product.id !== id
      ),
    });
  },

  clearCart: () => set({ cart: [] }),
}));