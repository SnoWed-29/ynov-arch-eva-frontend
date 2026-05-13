import { useState } from "react";

export default function ProductForm({
  onSubmit,
  initialData,
}: any) {
  const [formData, setFormData] =
    useState(
      initialData || {
        name: "",
        description: "",
        price: "",
        stock_quantity: "",
        category_id: "",
      }
    );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
      className="space-y-4"
    >
      <input
        name="name"
        placeholder="Name"
        className="border p-3 rounded w-full"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="description"
        placeholder="Description"
        className="border p-3 rounded w-full"
        value={formData.description}
        onChange={handleChange}
      />

      <input
        name="price"
        placeholder="Price"
        className="border p-3 rounded w-full"
        value={formData.price}
        onChange={handleChange}
      />

      <input
        name="stock_quantity"
        placeholder="Stock"
        className="border p-3 rounded w-full"
        value={
          formData.stock_quantity
        }
        onChange={handleChange}
      />

      <input
        name="category_id"
        placeholder="Category ID"
        className="border p-3 rounded w-full"
        value={formData.category_id}
        onChange={handleChange}
      />

      <button className="bg-black text-white px-6 py-3 rounded">
        Save Product
      </button>
    </form>
  );
}