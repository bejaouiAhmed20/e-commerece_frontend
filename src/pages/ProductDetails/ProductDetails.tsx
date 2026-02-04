import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from 'react-toastify';
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import type { Product } from "../../types/product";
import { ProductService } from "../../services/product.service";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, loading: cartLoading } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const response = await ProductService.getProductBySlug(id);
        setProduct(response.data);
      } catch (err) {
        setError('Product not found');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    
    try {
      await addToCart(product.id, 1);
      toast.success('Product added to cart!');
    } catch (error) {
      console.error('Failed to add to cart:', error);
      toast.error('Failed to add item to cart');
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-white">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500">{error || 'Product not found'}</p>
      </div>
    );
  }

  const displayPrice = parseFloat(product.price);
  const discountedPrice = product.discount > 0 
    ? displayPrice * (1 - product.discount / 100) 
    : displayPrice;

  // Parse images array if it's a string
  const images = typeof product.images === 'string' 
    ? JSON.parse(product.images.replace(/[{}]/g, '')) 
    : product.images || [];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square">
            <img 
              src={images[selectedImage] || 'https://via.placeholder.com/500'} 
              alt={product.title}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-blue-500' : 'border-gray-600'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="text-white space-y-4">
          <div>
            <h1 className="text-3xl font-bold">{product.title}</h1>
            {product.brand && (
              <p className="text-gray-400 mt-1">by {product.brand.name}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            {product.discount > 0 ? (
              <>
                <span className="text-3xl font-bold text-green-400">
                  ${discountedPrice.toFixed(2)}
                </span>
                <span className="text-xl text-gray-400 line-through">
                  ${displayPrice.toFixed(2)}
                </span>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                  -{product.discount}% OFF
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold">${displayPrice.toFixed(2)}</span>
            )}
          </div>

          {product.ratingAvg && parseFloat(product.ratingAvg) > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    {i < Math.floor(parseFloat(product.ratingAvg)) ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <span className="text-gray-300">
                {parseFloat(product.ratingAvg).toFixed(1)} ({product.ratingCount} reviews)
              </span>
            </div>
          )}

          {product.description && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>
          )}

          {product.notes.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Features</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                {product.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center gap-4">
            <span className={`px-3 py-1 rounded text-sm ${
              product.stock > 0 ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
            }`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
            {product.sizeMl && (
              <span className="text-gray-400">Size: {product.sizeMl}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={cartLoading || product.stock === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-6 py-3 rounded-lg text-white font-semibold transition-colors"
          >
            {cartLoading ? 'Adding...' : 
             product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
