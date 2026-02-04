import AdminLayout from "../../components/layout/AdminLayout";

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Products</h2>
            <p className="text-gray-300 mb-4">Manage your product catalog</p>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Orders</h2>
            <p className="text-gray-300 mb-4">View and manage orders</p>
          </div>

          <div className="bg-slate-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Users</h2>
            <p className="text-gray-300 mb-4">Manage user accounts</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}