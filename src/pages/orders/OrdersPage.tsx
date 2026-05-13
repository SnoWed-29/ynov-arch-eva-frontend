import { useEffect } from "react";
import { useOrderStore } from "../../store/orderStore";
import { Link } from "react-router-dom";

export default function OrdersPage() {
  const { orders, fetchOrders } =
    useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">
        My Orders
      </h1>

      <div className="space-y-4">
        {orders.map((order: any) => (
          <Link
            to={`/orders/${order.id}`}
            key={order.id}
          >
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex justify-between">
                <div>
                  <h2 className="font-bold">
                    Order #{order.id}
                  </h2>

                  <p>
                    Status:
                    {order.status}
                  </p>
                </div>

                <p className="text-2xl font-bold">
                  $
                  {
                    order.total_amount
                  }
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}