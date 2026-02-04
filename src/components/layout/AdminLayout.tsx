import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import AdminSidebar from "../admin/AdminSidebar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user } = useAuth();

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-slate-800 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
          <p className="text-gray-300 mb-4">Admin access required</p>
          <Link to="/" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-900">
      <AdminSidebar />
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}