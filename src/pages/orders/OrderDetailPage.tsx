import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { orderService } from "../../services/orderService";

export default function OrderDetailPage() {
  const { id } = useParams();

  const [order, setOrder] =
    useState<any>(null);

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    const data =
      await orderService.getOrder(id!);

    setOrder(data.order);
  };

  if (!order)
    return <p className="p-8">Loading...</p>;

  return (
    <div className="p-8">
      <div className="bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold">
          Order Details
        </h1>

        <p className="mt-4">
          Status:
          {order.status}
        </p>

        <div className="mt-8 space-y-4">
          {order.items.map(
            (item: any, index: number) => (
              <div
                key={index}
                className="border p-4 rounded"
              >
                <p>
                  Product:
                  {
                    item.product_id
                  }
                </p>

                <p>
                  Quantity:
                  {item.quantity}
                </p>

                <p>
                  Unit Price: $
                  {
                    item.unit_price
                  }
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}