import { create } from "zustand";
import { productService } from "../services/productService";

interface ProductState {
  products: any[];
  categories: any[];
  loading: boolean;

  fetchProducts: () => Promise<void>;
  fetchCategories: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  categories: [],
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });

    const data = await productService.getProducts();

    set({
      products: data.products,
      loading: false,
    });
  },

  fetchCategories: async () => {
    const data = await productService.getCategories();

    set({
      categories: data.categories,
    });
  },
}));