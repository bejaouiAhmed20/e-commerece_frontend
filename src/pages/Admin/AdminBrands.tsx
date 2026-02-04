import { useState, useEffect } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { AdminService } from "../../services/admin.service";

export default function AdminBrands() {
  const [brands, setBrands] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBrand, setEditingBrand] = useState<any>(null);
  const [formData, setFormData] = useState({ name: "", slug: "" });

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      const response = await AdminService.getFilters();
      setBrands(response.data.brands || []);
    } catch (error) {
      console.error("Failed to fetch brands:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBrand) {
        await AdminService.updateBrand(editingBrand.id, formData);
      } else {
        await AdminService.createBrand(formData);
      }
      setShowForm(false);
      setEditingBrand(null);
      setFormData({ name: "", slug: "" });
      fetchBrands();
    } catch (error) {
      console.error("Failed to save brand:", error);
      alert("Failed to save brand");
    }
  };

  const handleEdit = (brand: any) => {
    setEditingBrand(brand);
    setFormData({ name: brand.name, slug: brand.slug });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this brand?")) {
      try {
        await AdminService.deleteBrand(id);
        fetchBrands();
      } catch (error) {
        console.error("Failed to delete brand:", error);
        alert("Failed to delete brand");
      }
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="p-6 text-white">Loading...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white">Manage Brands</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white"
          >
            Add Brand
          </button>
        </div>

        {showForm && (
          <div className="bg-slate-800 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingBrand ? "Edit Brand" : "Add New Brand"}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Brand Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
                required
              />
              <input
                type="text"
                placeholder="Slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
                required
              />
              <div className="col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
                >
                  {editingBrand ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingBrand(null);
                  }}
                  className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded text-white"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-slate-800 rounded-lg overflow-hidden">
          <table className="w-full text-white">
            <thead className="bg-slate-700">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Slug</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr key={brand.id} className="border-t border-slate-700">
                  <td className="p-3">{brand.name}</td>
                  <td className="p-3">{brand.slug}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleEdit(brand)}
                      className="bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-sm mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(brand.id)}
                      className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}