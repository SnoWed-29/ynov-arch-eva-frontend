import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

export default function RegisterPage() {
  const navigate = useNavigate();

  const { register, loading, error } =
    useAuthStore();

  const [formData, setFormData] =
    useState({
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      phone: "",
      address: "",
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    await register(formData);

    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow w-[500px]"
      >
        <h1 className="text-3xl font-bold mb-6">
          Register
        </h1>

        <div className="grid grid-cols-2 gap-4">
          <input
            name="first_name"
            placeholder="First Name"
            className="border p-3 rounded"
            onChange={handleChange}
          />

          <input
            name="last_name"
            placeholder="Last Name"
            className="border p-3 rounded"
            onChange={handleChange}
          />
        </div>

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-3 rounded w-full mt-4"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-3 rounded w-full mt-4"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          className="border p-3 rounded w-full mt-4"
          onChange={handleChange}
        />

        <input
          name="address"
          placeholder="Address"
          className="border p-3 rounded w-full mt-4"
          onChange={handleChange}
        />

        {error && (
          <p className="text-red-500 mt-4">
            {error}
          </p>
        )}

        <button className="bg-black text-white w-full py-3 rounded mt-6">
          {loading ? "Loading..." : "Register"}
        </button>
      </form>
    </div>
  );
}