import { useEffect } from "react";
import { useProductStore } from "../../store/productStore";
import { useOrderStore } from "../../store/orderStore";
import { usePaymentStore } from "../../store/paymentStore";
import AdminNav from "../../components/admin/AdminNav";

export default function DashboardPage() {
  const { products, fetchProducts } =
    useProductStore();

  const { orders, fetchOrders } =
    useOrderStore();

  const {
    transactions,
    fetchAllTransactions,
  } = usePaymentStore();

  useEffect(() => {
    fetchProducts();
    fetchOrders();
    fetchAllTransactions();
  }, []);

  return (
    <div className="p-8">
      <AdminNav />

      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="text-gray-500">
            Products
          </h2>

          <p className="text-4xl font-bold mt-4">
            {products.length}
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="text-gray-500">
            Orders
          </h2>

          <p className="text-4xl font-bold mt-4">
            {orders.length}
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="text-gray-500">
            Transactions
          </h2>

          <p className="text-4xl font-bold mt-4">
            {transactions.length}
          </p>
        </div>
      </div>
    </div>
  );
}