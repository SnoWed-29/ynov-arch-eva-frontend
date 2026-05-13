import API from "../config/api";

export const paymentService = {
  processPayment: async (
    order_id: string,
    card_number: string
  ) => {
    const response = await API.post("/payments", {
      order_id,
      card_number,
    });

    return response.data;
  },

  getTransactions: async () => {
    const response = await API.get("/payments/my");

    return response.data;
  },
};