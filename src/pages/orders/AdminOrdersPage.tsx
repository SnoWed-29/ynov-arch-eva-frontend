import { useEffect } from "react";
import { useOrderStore } from "../../store/orderStore";
import { orderService } from "../../services/orderService";
import AdminNav from "../../components/admin/AdminNav";

export default function AdminOrdersPage() {
  const { orders, fetchOrders } =
    useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (
    id: string,
    status: string
  ) => {
    await orderService.updateOrderStatus(
      id,
      status
    );

    fetchOrders();
  };

  return (
    <div className="p-8">
      <AdminNav />

      <h1 className="text-4xl font-bold mb-8">
        Manage Orders
      </h1>

      <div className="space-y-4">
        {orders.map((order: any) => (
          <div
            key={order.id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-bold">
                  {order.id}
                </h2>

                <p>
                  {order.status}
                </p>

                <p>
                  $
                  {
                    order.total_amount
                  }
                </p>
              </div>

              <select
                value={order.status}
                onChange={(e) =>
                  updateStatus(
                    order.id,
                    e.target.value
                  )
                }
                className="border p-2 rounded"
              >
                <option>
                  pending
                </option>

                <option>
                  confirmed
                </option>

                <option>
                  shipped
                </option>

                <option>
                  delivered
                </option>

                <option>
                  cancelled
                </option>

                <option>
                  paid
                </option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}