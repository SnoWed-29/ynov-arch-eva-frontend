import { useEffect, useState } from "react";
import { useProductStore } from "../../store/productStore";
import { productService } from "../../services/productService";
import AdminNav from "../../components/admin/AdminNav";

export default function AdminCategoriesPage() {
  const {
    categories,
    fetchCategories,
  } = useProductStore();

  const [formData, setFormData] =
    useState({
      name: "",
      slug: "",
    });

  const [editing, setEditing] =
    useState<any>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async () => {
    if (editing) {
      await productService.updateCategory(
        editing.id,
        formData
      );
    } else {
      await productService.createCategory(
        formData
      );
    }

    setFormData({
      name: "",
      slug: "",
    });

    setEditing(null);

    fetchCategories();
  };

  const deleteCategory =
    async (id: string) => {
      await productService.deleteCategory(
        id
      );

      fetchCategories();
    };

  return (
    <div className="p-8">
      <AdminNav />

      <h1 className="text-4xl font-bold mb-8">
        Categories
      </h1>

      <div className="bg-white p-8 rounded-xl shadow mb-8">
        <div className="space-y-4">
          <input
            placeholder="Name"
            className="border p-3 rounded w-full"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name:
                  e.target.value,
              })
            }
          />

          <input
            placeholder="Slug"
            className="border p-3 rounded w-full"
            value={formData.slug}
            onChange={(e) =>
              setFormData({
                ...formData,
                slug:
                  e.target.value,
              })
            }
          />

          <button
            onClick={handleSubmit}
            className="bg-black text-white px-6 py-3 rounded"
          >
            {editing
              ? "Update"
              : "Create"}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((cat: any) => (
          <div
            key={cat.id}
            className="bg-white p-6 rounded-xl shadow flex justify-between"
          >
            <div>
              <h2 className="font-bold">
                {cat.name}
              </h2>

              <p>
                {cat.slug}
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditing(cat);

                  setFormData({
                    name: cat.name,
                    slug: cat.slug,
                  });
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteCategory(
                    cat.id
                  )
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}