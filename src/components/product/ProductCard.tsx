import type { Product } from "../../types/product";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from 'react-toastify';
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, loading } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, 1);
      toast.success(`${product.title} added to cart!`);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      toast.error('Failed to add item to cart');
    }
  };

  const displayPrice = parseFloat(product.price);
  const discountedPrice = product.discount > 0 
    ? displayPrice * (1 - product.discount / 100) 
    : displayPrice;

  // Parse images array if it's a string
  const images = typeof product.images === 'string' 
    ? JSON.parse(product.images.replace(/[{}]/g, '')) 
    : product.images || [];

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-slate-800 p-4 rounded-xl relative"
    >
      {product.badge && (
        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs">
          {product.badge}
        </div>
      )}
      
      <div className="aspect-square mb-3">
        <img 
          src={images[0] || 'https://via.placeholder.com/300'} 
          alt={product.title}
          className="w-full h-full object-cover rounded-lg" 
        />
      </div>
      
      <h2 className="text-white mt-2 font-semibold truncate">{product.title}</h2>
      
      <div className="flex items-center gap-2 mt-1">
        {product.discount > 0 ? (
          <>
            <p className="text-green-400 font-bold">${discountedPrice.toFixed(2)}</p>
            <p className="text-gray-400 line-through text-sm">${displayPrice.toFixed(2)}</p>
            <span className="text-red-400 text-xs">-{product.discount}%</span>
          </>
        ) : (
          <p className="text-white font-bold">${displayPrice.toFixed(2)}</p>
        )}
      </div>

      {product.ratingAvg && parseFloat(product.ratingAvg) > 0 && (
        <div className="flex items-center gap-1 mt-1">
          <span className="text-yellow-400">★</span>
          <span className="text-gray-300 text-sm">
            {parseFloat(product.ratingAvg).toFixed(1)} ({product.ratingCount})
          </span>
        </div>
      )}

      <div className="flex gap-2 mt-3">
        <Link
          to={`/product/${product.slug}`}
          className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-white text-sm flex-1 text-center transition-colors"
        >
          View Details
        </Link>

        <button
          onClick={handleAddToCart}
          disabled={loading || product.stock === 0}
          className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-3 py-2 rounded text-white text-sm transition-colors"
        >
          {loading ? '...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </motion.div>
  );
}