import { useEffect, useState } from "react";
import { paymentService } from "../../services/paymentService";

export default function TransactionsPage() {
  const [transactions, setTransactions] =
    useState<any[]>([]);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions =
    async () => {
      const data =
        await paymentService.getTransactions();

      setTransactions(
        data.transactions
      );
    };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">
        Transactions
      </h1>

      <div className="space-y-4">
        {transactions.map((tx) => (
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
                  Status:
                  {tx.status}
                </p>
              </div>

              <p className="text-2xl font-bold">
                ${tx.amount}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}