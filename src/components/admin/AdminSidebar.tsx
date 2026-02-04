import { Link, useLocation } from "react-router-dom";
import {
  ChartBarIcon,
  CubeIcon,
  TagIcon,
  FolderIcon,
  ShoppingCartIcon,
  UsersIcon,
  HomeIcon
} from '@heroicons/react/24/outline';

export default function AdminSidebar() {
  const location = useLocation();

  const menuItems = [
    { path: "/admin", label: "Dashboard", icon: ChartBarIcon },
    { path: "/admin/products", label: "Products", icon: CubeIcon },
    { path: "/admin/brands", label: "Brands", icon: TagIcon },
    { path: "/admin/categories", label: "Categories", icon: FolderIcon },
    { path: "/admin/orders", label: "Orders", icon: ShoppingCartIcon },
    { path: "/admin/users", label: "Users", icon: UsersIcon },
  ];

  return (
    <div className="w-64 bg-slate-800 min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white">Admin Panel</h2>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === item.path
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <IconComponent className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-8 pt-8 border-t border-slate-700">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-white rounded-lg transition-colors"
        >
          <HomeIcon className="w-5 h-5" />
          <span>Back to Store</span>
        </Link>
      </div>
    </div>
  );
}