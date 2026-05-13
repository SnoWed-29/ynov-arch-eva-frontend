import API from "../config/api";

export const productService = {
  getProducts: async () => {
    const response = await API.get("/products");

    return response.data;
  },

  getProduct: async (id: string) => {
    const response = await API.get(`/products/${id}`);

    return response.data;
  },

  getCategories: async () => {
    const response = await API.get("/products/categories");

    return response.data;
  },

  createProduct: async (data: any) => {
    const response = await API.post("/products", data);

    return response.data;
  },
  updateProduct: async (
  id: string,
  data: any
) => {
  const response = await API.put(
    `/products/${id}`,
    data
  );

  return response.data;
},

deleteProduct: async (id: string) => {
  const response = await API.delete(
    `/products/${id}`
  );

  return response.data;
},

createCategory: async (data: any) => {
  const response = await API.post(
    "/products/categories",
    data
  );

  return response.data;
},

updateCategory: async (
  id: string,
  data: any
) => {
  const response = await API.put(
    `/products/categories/${id}`,
    data
  );

  return response.data;
},

deleteCategory: async (
  id: string
) => {
  const response = await API.delete(
    `/products/categories/${id}`
  );

  return response.data;
},

};