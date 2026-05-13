import { create } from "zustand";
import API from "../config/api";

interface PaymentState {
  transactions: any[];

  fetchAllTransactions: () => Promise<void>;
}

export const usePaymentStore =
  create<PaymentState>((set) => ({
    transactions: [],

    fetchAllTransactions:
      async () => {
        const response =
          await API.get(
            "/payments"
          );

        set({
          transactions:
            response.data
              .transactions,
        });
      },
  }));