import { create } from "zustand";
import { orderService } from "../services/orderService";

interface OrderState {
  orders: any[];
  loading: boolean;

  fetchOrders: () => Promise<void>;
}

export const useOrderStore =
  create<OrderState>((set) => ({
    orders: [],
    loading: false,

    fetchOrders: async () => {
      set({ loading: true });

      const data =
        await orderService.getOrders();

      set({
        orders: data.orders,
        loading: false,
      });
    },
  }));