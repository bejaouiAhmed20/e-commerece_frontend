import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, loading, updateCartItem, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl text-white mb-4">Shopping Cart</h1>
        <p className="text-gray-400 mb-4">Please login to view your cart</p>
        <Link to="/login" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white">
          Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-white">Loading cart...</p>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.product.price);
    const discountedPrice = item.product.discount > 0 
      ? price * (1 - item.product.discount / 100) 
      : price;
    return sum + (discountedPrice * item.quantity);
  }, 0);

  const handleQuantityChange = async (productId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      await removeFromCart(productId);
    } else {
      await updateCartItem(productId, newQuantity);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Shopping Cart</h1>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-red-400 hover:text-red-300 text-sm"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-400 mb-4">Your cart is empty</p>
          <Link 
            to="/" 
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white inline-block"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => {
            const price = parseFloat(item.product.price);
            const discountedPrice = item.product.discount > 0 
              ? price * (1 - item.product.discount / 100) 
              : price;
            
            return (
              <div key={item.id} className="bg-slate-800 p-4 rounded-lg">
                <div className="flex gap-4">
                  <div className="w-20 h-20 flex-shrink-0">
                    <img 
                      src={item.product.images[0] || 'https://via.placeholder.com/80'} 
                      alt={item.product.title}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-white font-semibold">{item.product.title}</h3>
                    <p className="text-gray-400 text-sm">{item.product.brand?.name}</p>
                    
                    <div className="flex items-center gap-2 mt-1">
                      {item.product.discount > 0 ? (
                        <>
                          <span className="text-green-400 font-bold">
                            ${discountedPrice.toFixed(2)}
                          </span>
                          <span className="text-gray-400 line-through text-sm">
                            ${price.toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span className="text-white font-bold">${price.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                        className="bg-gray-600 hover:bg-gray-500 w-8 h-8 rounded flex items-center justify-center text-white"
                      >
                        -
                      </button>
                      <span className="text-white w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                        className="bg-gray-600 hover:bg-gray-500 w-8 h-8 rounded flex items-center justify-center text-white"
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-white font-bold">
                        ${(discountedPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-red-400 hover:text-red-300 ml-2"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          
          <div className="bg-slate-800 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-white">Total: ${total.toFixed(2)}</span>
              <div className="flex gap-3">
                <Link 
                  to="/" 
                  className="bg-gray-600 hover:bg-gray-500 px-6 py-2 rounded text-white"
                >
                  Continue Shopping
                </Link>
                <Link 
                  to="/checkout"
                  className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded text-white"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
