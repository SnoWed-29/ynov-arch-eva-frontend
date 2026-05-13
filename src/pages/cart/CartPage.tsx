import { useCartStore } from "../../store/cartStore";
import { orderService } from "../../services/orderService";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } =
    useCartStore();

  const checkout = async () => {
    const items = cart.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
    }));

    await orderService.createOrder(items);

    alert("Order created!");

    clearCart();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Cart
      </h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.product.id}
            className="bg-white p-4 rounded shadow flex justify-between"
          >
            <div>
              <h2 className="font-bold">
                {item.product.name}
              </h2>

              <p>
                Quantity: {item.quantity}
              </p>
            </div>

            <button
              onClick={() =>
                removeFromCart(
                  item.product.id
                )
              }
              className="bg-red-500 text-white px-4 rounded"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={checkout}
        className="mt-8 bg-black text-white px-6 py-3 rounded"
      >
        Checkout
      </button>
    </div>
  );
}