import { useEffect, useState } from "react";
import { useProductStore } from "../../store/productStore";
import { productService } from "../../services/productService";
import ProductForm from "../../components/products/ProductForm";
import AdminNav from "../../components/admin/AdminNav";

export default function AdminProductsPage() {
  const { products, fetchProducts } =
    useProductStore();

  const [editing, setEditing] =
    useState<any>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const createProduct = async (
    data: any
  ) => {
    await productService.createProduct(
      data
    );

    fetchProducts();
  };

  const updateProduct = async (
    data: any
  ) => {
    await productService.updateProduct(
      editing.id,
      data
    );

    setEditing(null);

    fetchProducts();
  };

  const deleteProduct = async (
    id: string
  ) => {
    await productService.deleteProduct(
      id
    );

    fetchProducts();
  };

  return (
    <div className="p-8">
      <AdminNav />

      <h1 className="text-4xl font-bold mb-8">
        Manage Products
      </h1>

      <div className="bg-white p-8 rounded-xl shadow mb-8">
        <ProductForm
          onSubmit={
            editing
              ? updateProduct
              : createProduct
          }
          initialData={editing}
        />
      </div>

      <div className="space-y-4">
        {products.map((product: any) => (
          <div
            key={product.id}
            className="bg-white p-6 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <h2 className="font-bold text-xl">
                {product.name}
              </h2>

              <p>
                ${product.price}
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() =>
                  setEditing(
                    product
                  )
                }
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteProduct(
                    product.id
                  )
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}