import { useEffect } from "react";
import { useProductStore } from "../../store/productStore";
import { useCartStore } from "../../store/cartStore";

export default function ProductsPage() {
  const { products, fetchProducts } =
    useProductStore();

  const { addToCart } = useCartStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">
        Products
      </h1>

      <div className="grid grid-cols-4 gap-6">
        {products.map((product: any) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-xl shadow"
          >
            <h2 className="text-xl font-bold">
              {product.name}
            </h2>

            <p className="text-gray-500 mt-2">
              {product.description}
            </p>

            <p className="text-2xl font-bold mt-4">
              ${product.price}
            </p>

            <button
              onClick={() =>
                addToCart(product)
              }
              className="mt-4 bg-black text-white px-4 py-2 rounded"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}