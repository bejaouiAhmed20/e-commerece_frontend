import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from 'react-toastify';
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { OrderService } from "../../services/order.service";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    shippingFullName: "",
    shippingPhone: "",
    shippingAddressLine1: "",
    shippingAddressLine2: "",
    shippingCity: "",
    shippingState: "",
    shippingPostalCode: "",
    shippingCountry: "TN",
    paymentMethod: "COD" as "COD" | "CARD"
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.product.price) * item.quantity), 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (cart.length === 0) {
      setError("Your cart is empty");
      setLoading(false);
      return;
    }

    try {
      if (user) {
        // Logged in user - create order normally
        const orderData = {
          currency: "TND",
          shippingFullName: formData.shippingFullName,
          shippingPhone: formData.shippingPhone,
          shippingAddressLine1: formData.shippingAddressLine1,
          shippingAddressLine2: formData.shippingAddressLine2 || undefined,
          shippingCity: formData.shippingCity,
          shippingState: formData.shippingState || undefined,
          shippingPostalCode: formData.shippingPostalCode,
          shippingCountry: formData.shippingCountry
        };

        await OrderService.createOrder(orderData);
        clearCart();
        navigate(`/orders`);
      } else {
        // Guest user - create actual guest order
        const guestOrderData = {
          currency: "TND",
          shippingFullName: formData.shippingFullName,
          shippingPhone: formData.shippingPhone,
          shippingAddressLine1: formData.shippingAddressLine1,
          shippingAddressLine2: formData.shippingAddressLine2 || undefined,
          shippingCity: formData.shippingCity,
          shippingState: formData.shippingState || undefined,
          shippingPostalCode: formData.shippingPostalCode,
          shippingCountry: formData.shippingCountry,
          items: cart.map(item => ({
            productId: item.productId,
            quantity: item.quantity
          }))
        };

        await OrderService.createGuestOrder(guestOrderData);
        clearCart();
        toast.success('Order placed successfully! Thank you for your purchase.');
        navigate("/");
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to create order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Checkout</h1>
          {!user && (
            <div className="text-sm text-gray-300">
              <span>Guest Checkout | </span>
              <Link to="/login" className="text-blue-400 hover:text-blue-300">
                Login for order tracking
              </Link>
            </div>
          )}
        </div>
        
        {cart.length === 0 ? (
          <div className="bg-slate-800 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Cart is Empty</h2>
            <p className="text-gray-300 mb-4">Add some items to your cart before checkout</p>
            <button
              onClick={() => navigate("/products")}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping & Payment Form */}
          <div className="bg-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-6">Shipping & Payment</h2>
            
            {error && (
              <div className="mb-4 p-3 bg-red-900/50 border border-red-700 rounded text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Shipping Information */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Shipping Address</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.shippingFullName}
                      onChange={(e) => setFormData({ ...formData, shippingFullName: e.target.value })}
                      className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={formData.shippingPhone}
                      onChange={(e) => setFormData({ ...formData, shippingPhone: e.target.value })}
                      className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Address Line 1 *
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddressLine1}
                    onChange={(e) => setFormData({ ...formData, shippingAddressLine1: e.target.value })}
                    className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Address Line 2
                  </label>
                  <input
                    type="text"
                    value={formData.shippingAddressLine2}
                    onChange={(e) => setFormData({ ...formData, shippingAddressLine2: e.target.value })}
                    className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.shippingCity}
                      onChange={(e) => setFormData({ ...formData, shippingCity: e.target.value })}
                      className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1">
                      State
                    </label>
                    <input
                      type="text"
                      value={formData.shippingState}
                      onChange={(e) => setFormData({ ...formData, shippingState: e.target.value })}
                      className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      value={formData.shippingPostalCode}
                      onChange={(e) => setFormData({ ...formData, shippingPostalCode: e.target.value })}
                      className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">
                    Country
                  </label>
                  <select
                    value={formData.shippingCountry}
                    onChange={(e) => setFormData({ ...formData, shippingCountry: e.target.value })}
                    className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="TN">Tunisia</option>
                    <option value="US">United States</option>
                    <option value="FR">France</option>
                  </select>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Payment Method</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={true}
                      readOnly
                      className="mr-2"
                    />
                    <span className="text-white">Cash on Delivery</span>
                  </label>
                  <label className="flex items-center opacity-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="CARD"
                      disabled
                      className="mr-2"
                    />
                    <span className="text-gray-400">Credit Card (Coming Soon)</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-3 rounded font-semibold"
              >
                {loading ? "Placing Order..." : `Place Order - ${total.toFixed(2)} TND`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="text-white font-medium">{item.product.title}</p>
                    <p className="text-gray-300">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-white">{(parseFloat(item.product.price) * item.quantity).toFixed(2)} TND</p>
                </div>
              ))}
              
              <div className="border-t border-slate-700 pt-4 space-y-2">
                <div className="flex justify-between text-white">
                  <span>Subtotal:</span>
                  <span>{subtotal.toFixed(2)} TND</span>
                </div>
                <div className="flex justify-between text-white">
                  <span>Shipping:</span>
                  <span>{shipping.toFixed(2)} TND</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg">
                  <span>Total:</span>
                  <span>{total.toFixed(2)} TND</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}