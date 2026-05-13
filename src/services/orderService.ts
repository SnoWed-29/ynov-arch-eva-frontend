import API from "../config/api";

export const orderService = {
  createOrder: async (items: any[]) => {
    const response = await API.post("/orders", {
      items,
    });

    return response.data;
  },

  getOrders: async () => {
    const response = await API.get("/orders");

    return response.data;
  },

  getOrder: async (id: string) => {
    const response = await API.get(`/orders/${id}`);

    return response.data;
  },
  updateOrderStatus: async (
  id: string,
  status: string
) => {
  const response = await API.patch(
    `/orders/${id}/status`,
    { status }
  );

  return response.data;
},

};