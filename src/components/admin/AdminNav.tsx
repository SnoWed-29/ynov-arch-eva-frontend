import { Link } from "react-router-dom";

export default function AdminNav() {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8">
      <div className="flex gap-6">
        <Link
          to="/admin"
          className="font-semibold"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="font-semibold"
        >
          Products
        </Link>

        <Link
          to="/admin/categories"
          className="font-semibold"
        >
          Categories
        </Link>

        <Link
          to="/admin/orders"
          className="font-semibold"
        >
          Orders
        </Link>

        <Link
          to="/admin/transactions"
          className="font-semibold"
        >
          Transactions
        </Link>
      </div>
    </div>
  );
}