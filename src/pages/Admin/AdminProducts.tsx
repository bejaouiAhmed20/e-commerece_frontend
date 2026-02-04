import { useState, useEffect } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { ProductService } from "../../services/product.service";
import { AdminService } from "../../services/admin.service";
import type { Product } from "../../types/product";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    brandId: "",
    categoryId: "",
    price: "",
    discount: "0",
    badge: "",
    stock: "0",
    description: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, filtersRes] = await Promise.all([
        ProductService.getProducts({ limit: 100 }),
        AdminService.getFilters(),
      ]);
      setProducts(productsRes.data.items || []);
      setBrands(filtersRes.data.brands || []);
      setCategories(filtersRes.data.categories || []);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        brandId: Number(formData.brandId),
        categoryId: Number(formData.categoryId),
        price: Number(formData.price),
        discount: Number(formData.discount),
        stock: Number(formData.stock),
      };

      if (editingProduct) {
        await AdminService.updateProduct(editingProduct.id, data);
      } else {
        await AdminService.createProduct(data);
      }

      setShowForm(false);
      setEditingProduct(null);
      setFormData({
        title: "",
        brandId: "",
        categoryId: "",
        price: "",
        discount: "0",
        badge: "",
        stock: "0",
        description: "",
      });
      fetchData();
    } catch (error) {
      console.error("Failed to save product:", error);
      alert("Failed to save product");
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      brandId: product.brandId.toString(),
      categoryId: product.categoryId.toString(),
      price: product.price,
      discount: product.discount.toString(),
      badge: product.badge || "",
      stock: product.stock.toString(),
      description: product.description || "",
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await AdminService.deleteProduct(id);
        fetchData();
      } catch (error) {
        console.error("Failed to delete product:", error);
        alert("Failed to delete product");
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
          <h1 className="text-3xl font-bold text-white">Manage Products</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white"
          >
            Add Product
          </button>
        </div>

        {showForm && (
          <div className="bg-slate-800 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Product Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
                required
              />
              <select
                value={formData.brandId}
                onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
                required
              >
                <option value="">Select Brand</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
                required
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
                required
              />
              <input
                type="number"
                placeholder="Discount %"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
              />
              <input
                type="text"
                placeholder="Badge (optional)"
                value={formData.badge}
                onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
              />
              <input
                type="number"
                placeholder="Stock"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded"
                required
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-gray-700 text-white p-2 rounded col-span-2"
                rows={3}
              />
              <div className="col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
                >
                  {editingProduct ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingProduct(null);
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
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Brand</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-slate-700">
                  <td className="p-3">{product.title}</td>
                  <td className="p-3">{product.brand?.name}</td>
                  <td className="p-3">${product.price}</td>
                  <td className="p-3">{product.stock}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleEdit(product)}
                      className="bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-sm mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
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