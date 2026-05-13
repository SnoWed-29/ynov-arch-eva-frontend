import { useEffect, useState } from "react";
import { authService } from "../../services/authService";

export default function ProfilePage() {
  const [profile, setProfile] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [formData, setFormData] =
    useState({
      first_name: "",
      last_name: "",
      phone: "",
      address: "",
    });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data =
        await authService.getProfile();

      setProfile(data.user);

      setFormData({
        first_name:
          data.user.Profile.first_name,
        last_name:
          data.user.Profile.last_name,
        phone: data.user.Profile.phone,
        address:
          data.user.Profile.address,
      });
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    await authService.updateProfile(
      formData
    );

    alert("Profile updated");
  };

  if (loading)
    return <p className="p-8">Loading...</p>;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">
          My Profile
        </h1>

        <div className="space-y-4">
          <input
            value={formData.first_name}
            onChange={(e) =>
              setFormData({
                ...formData,
                first_name:
                  e.target.value,
              })
            }
            className="border p-3 rounded w-full"
          />

          <input
            value={formData.last_name}
            onChange={(e) =>
              setFormData({
                ...formData,
                last_name:
                  e.target.value,
              })
            }
            className="border p-3 rounded w-full"
          />

          <input
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            className="border p-3 rounded w-full"
          />

          <input
            value={formData.address}
            onChange={(e) =>
              setFormData({
                ...formData,
                address:
                  e.target.value,
              })
            }
            className="border p-3 rounded w-full"
          />

          <button
            onClick={updateProfile}
            className="bg-black text-white px-6 py-3 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}