import { useEffect } from "react";
import { usePaymentStore } from "../../store/paymentStore";
import AdminNav from "../../components/admin/AdminNav";

export default function AdminTransactionsPage() {
  const {
    transactions,
    fetchAllTransactions,
  } = usePaymentStore();

  useEffect(() => {
    fetchAllTransactions();
  }, []);

  return (
    <div className="p-8">
      <AdminNav />

      <h1 className="text-4xl font-bold mb-8">
        Transactions
      </h1>

      <div className="space-y-4">
        {transactions.map((tx: any) => (
          <div
            key={tx.id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <div className="flex justify-between">
              <div>
                <p>
                  Transaction:
                  {tx.id}
                </p>

                <p>
                  Order:
                  {tx.order_id}
                </p>

                <p>
                  User:
                  {tx.user_id}
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold">
                  ${tx.amount}
                </p>

                <p>
                  {tx.status}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}