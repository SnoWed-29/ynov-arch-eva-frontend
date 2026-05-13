import { Link } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useCartStore } from "../../store/cartStore";

export default function Header() {
  const { user, logout } =
    useAuthStore();

  const { cart } = useCartStore();

  return (
    <header className="bg-black text-white px-8 py-4">
      <div className="flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold"
        >
          Store
        </Link>

        <nav className="flex gap-6 items-center">
          <Link to="/">
            Products
          </Link>

          <Link to="/orders">
            Orders
          </Link>

          <Link to="/transactions">
            Transactions
          </Link>

          <Link to="/profile">
            Profile
          </Link>

          <Link to="/cart">
            Cart ({cart.length})
          </Link>
            {user?.role === "admin" && (
            <Link to="/admin">
                Admin
            </Link>
            )}
          <span>
            {user?.email}
          </span>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}