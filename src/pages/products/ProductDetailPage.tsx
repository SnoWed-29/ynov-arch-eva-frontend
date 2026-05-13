import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productService } from "../../services/productService";
import { useCartStore } from "../../store/cartStore";

export default function ProductDetailPage() {
  const { id } = useParams();

  const [product, setProduct] =
    useState<any>(null);

  const { addToCart } = useCartStore();

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    const data =
      await productService.getProduct(
        id!
      );

    setProduct(data.product);
  };

  if (!product)
    return <p className="p-8">Loading...</p>;

  return (
    <div className="p-8">
      <div className="bg-white p-8 rounded-xl shadow">
        <h1 className="text-4xl font-bold">
          {product.name}
        </h1>

        <p className="text-gray-500 mt-4">
          {product.description}
        </p>

        <p className="text-3xl font-bold mt-6">
          ${product.price}
        </p>

        <p className="mt-2">
          Stock:
          {product.stock_quantity}
        </p>

        <button
          onClick={() =>
            addToCart(product)
          }
          className="bg-black text-white px-6 py-3 rounded mt-6"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}