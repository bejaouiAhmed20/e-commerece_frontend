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
  const [showImageUpload, setShowImageUpload] = useState<number | null>(null);
  const [uploadingImages, setUploadingImages] = useState(false);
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
  const [selectedImages, setSelectedImages] = useState<FileList | null>(null);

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
        const response = await AdminService.createProduct(data);
        // Upload images if any were selected
        if (selectedImages && selectedImages.length > 0) {
          await AdminService.uploadProductImages(response.data.id, selectedImages);
        }
      }

      setShowForm(false);
      setEditingProduct(null);
      setSelectedImages(null);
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

  const handleImageUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showImageUpload) return;
    
    const form = e.target as HTMLFormElement;
    const fileInput = form.querySelector('input[type="file"]') as HTMLInputElement;
    
    if (!fileInput.files || fileInput.files.length === 0) {
      alert('Please select at least one image');
      return;
    }

    try {
      setUploadingImages(true);
      await AdminService.uploadProductImages(showImageUpload, fileInput.files);
      setShowImageUpload(null);
      await fetchData(); // Refresh the product list
      alert('Images uploaded successfully!');
    } catch (error) {
      console.error('Failed to upload images:', error);
      alert('Failed to upload images');
    } finally {
      setUploadingImages(false);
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
              <div>
                <label className="block text-white text-sm font-medium mb-1">Product Title *</label>
                <input
                  type="text"
                  placeholder="Enter product title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">Brand *</label>
                <select
                  value={formData.brandId}
                  onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                  required
                >
                  <option value="">Select Brand</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">Category *</label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">Price *</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">Discount %</label>
                <input
                  type="number"
                  placeholder="0"
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">Badge</label>
                <input
                  type="text"
                  placeholder="e.g., NEW, SALE"
                  value={formData.badge}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1">Stock *</label>
                <input
                  type="number"
                  placeholder="0"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                  required
                />
              </div>
              {!editingProduct && (
                <div>
                  <label className="block text-white text-sm font-medium mb-1">Product Images</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setSelectedImages(e.target.files)}
                    className="w-full bg-gray-700 text-white p-2 rounded"
                  />
                </div>
              )}
              <div className="col-span-2">
                <label className="block text-white text-sm font-medium mb-1">Description</label>
                <textarea
                  placeholder="Product description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-gray-700 text-white p-2 rounded"
                  rows={3}
                />
              </div>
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

        {showImageUpload && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-slate-800 p-6 rounded-lg max-w-md w-full mx-4">
              <h2 className="text-xl font-bold text-white mb-4">Upload Product Images</h2>
              <form onSubmit={handleImageUpload}>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="w-full p-2 bg-gray-700 text-white rounded mb-4"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={uploadingImages}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-4 py-2 rounded text-white"
                  >
                    {uploadingImages ? 'Uploading...' : 'Upload'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowImageUpload(null)}
                    className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded text-white"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="bg-slate-800 rounded-lg overflow-hidden">
          <table className="w-full text-white">
            <thead className="bg-slate-700">
              <tr>
                <th className="p-3 text-left">Image</th>
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Brand</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                // Parse images array if it's a string
                const images = typeof product.images === 'string' 
                  ? JSON.parse(product.images.replace(/[{}]/g, '')) 
                  : product.images || [];
                
                return (
                <tr key={product.id} className="border-t border-slate-700">
                  <td className="p-3">
                    <img 
                      src={images[0] || 'https://via.placeholder.com/50'} 
                      alt={product.title}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>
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
                      onClick={() => setShowImageUpload(product.id)}
                      className="bg-green-600 hover:bg-green-700 px-2 py-1 rounded text-sm mr-2"
                    >
                      Images
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}