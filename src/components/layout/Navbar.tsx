import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout, loading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const isAdmin = user?.role === 'ADMIN';

  return (
    <nav className="flex justify-between items-center p-5 bg-slate-900 text-white">
      <Link to="/" className="text-xl font-bold hover:text-blue-400 transition-colors">
        E-Commerce
      </Link>
      
      <div className="flex items-center gap-4">
        {!isAdmin && (
          <>
            <Link 
              to="/" 
              className="hover:text-blue-400 transition-colors"
            >
              Home
            </Link>
            
            {user && (
              <Link 
                to="/orders" 
                className="hover:text-blue-400 transition-colors"
              >
                Orders
              </Link>
            )}
            
            <Link 
              to="/cart" 
              className="flex items-center gap-1 hover:text-blue-400 transition-colors"
            >
              <span>Cart</span>
              {cartItemCount > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </>
        )}
        
        {loading ? (
          <div className="w-6 h-6 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div>
        ) : user ? (
          <div className="flex items-center gap-3">
            {isAdmin ? (
              <Link to="/admin" className="text-gray-300 hover:text-white transition-colors">
                Admin Panel
              </Link>
            ) : (
              <Link to="/profile" className="text-gray-300 hover:text-white transition-colors">
                Profile
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link 
              to="/login" 
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition-colors"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm transition-colors"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}