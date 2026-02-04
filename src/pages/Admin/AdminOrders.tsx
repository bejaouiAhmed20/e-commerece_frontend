import { useState, useEffect } from "react";
import { AdminService } from "../../services/admin.service";

interface Order {
  id: number;
  userId: number;
  status: string;
  total: string;
  currency: string;
  shippingFullName: string;
  shippingPhone: string;
  shippingAddressLine1: string;
  shippingCity: string;
  createdAt: string;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchOrders();
  }, [page]);

  const fetchOrders = async () => {
    try {
      const response = await AdminService.getOrders({ page, limit: 10 });
      setOrders(response.data.items);
      setTotal(response.data.total);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (orderId: number) => {
    try {
      const response = await AdminService.getOrderById(orderId);
      setSelectedOrder(response.data);
      setShowDetails(true);
    } catch (error) {
      console.error('Failed to fetch order details:', error);
    }
  };

  const handleUpdateStatus = async (orderId: number, newStatus: string) => {
    try {
      await AdminService.updateOrderStatus(orderId, newStatus);
      setMessage(`Order status updated to ${newStatus}`);
      fetchOrders();
      if (selectedOrder?.order.id === orderId) {
        setSelectedOrder({
          ...selectedOrder,
          order: { ...selectedOrder.order, status: newStatus }
        });
      }
      setTimeout(() => setMessage(""), 3000);
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Failed to update order status");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-600';
      case 'SHIPPED': return 'bg-blue-600';
      case 'DELIVERED': return 'bg-green-600';
      case 'CANCELLED': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'PAID': return 'bg-green-600';
      case 'UNPAID': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Orders Management</h1>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-blue-900/50 border border-blue-700 rounded text-blue-200">
          {message}
        </div>
      )}

      <div className="bg-slate-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700">
              <tr>
                <th className="px-4 py-3 text-left text-white">ID</th>
                <th className="px-4 py-3 text-left text-white">Customer</th>
                <th className="px-4 py-3 text-left text-white">Total</th>
                <th className="px-4 py-3 text-left text-white">Status</th>
                <th className="px-4 py-3 text-left text-white">Date</th>
                <th className="px-4 py-3 text-left text-white">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-slate-700">
                  <td className="px-4 py-3 text-white">#{order.id}</td>
                  <td className="px-4 py-3 text-white">{order.shippingFullName}</td>
                  <td className="px-4 py-3 text-white">{order.total} {order.currency}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs text-white ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewDetails(order.id)}
                        className="bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-xs text-white"
                      >
                        View
                      </button>
                      {order.status === 'PENDING' && (
                        <button
                          onClick={() => handleUpdateStatus(order.id, 'SHIPPED')}
                          className="bg-green-600 hover:bg-green-700 px-2 py-1 rounded text-xs text-white"
                        >
                          Ship
                        </button>
                      )}
                      {order.status === 'SHIPPED' && (
                        <button
                          onClick={() => handleUpdateStatus(order.id, 'DELIVERED')}
                          className="bg-purple-600 hover:bg-purple-700 px-2 py-1 rounded text-xs text-white"
                        >
                          Deliver
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-700 flex justify-between items-center">
          <span className="text-gray-400">
            Showing {orders.length} of {total} orders
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed rounded text-white"
            >
              Previous
            </button>
            <span className="px-3 py-1 text-white">Page {page}</span>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={orders.length < 10}
              className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed rounded text-white"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {showDetails && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Order #{selectedOrder.order.id}</h2>
              <button
                onClick={() => setShowDetails(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {/* Order Info */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-1">Status</label>
                  <div className="flex gap-2 items-center">
                    <span className={`px-2 py-1 rounded text-xs text-white ${getStatusColor(selectedOrder.order.status)}`}>
                      {selectedOrder.order.status}
                    </span>
                    {selectedOrder.order.status === 'PENDING' && (
                      <button
                        onClick={() => handleUpdateStatus(selectedOrder.order.id, 'SHIPPED')}
                        className="bg-green-600 hover:bg-green-700 px-2 py-1 rounded text-xs text-white"
                      >
                        Mark as Shipped
                      </button>
                    )}
                    {selectedOrder.order.status === 'SHIPPED' && (
                      <button
                        onClick={() => handleUpdateStatus(selectedOrder.order.id, 'DELIVERED')}
                        className="bg-purple-600 hover:bg-purple-700 px-2 py-1 rounded text-xs text-white"
                      >
                        Mark as Delivered
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping Info */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Shipping Address</h3>
                <div className="bg-slate-700 p-3 rounded">
                  <p className="text-white">{selectedOrder.order.shippingFullName}</p>
                  <p className="text-gray-300">{selectedOrder.order.shippingPhone}</p>
                  <p className="text-gray-300">{selectedOrder.order.shippingAddressLine1}</p>
                  {selectedOrder.order.shippingAddressLine2 && (
                    <p className="text-gray-300">{selectedOrder.order.shippingAddressLine2}</p>
                  )}
                  <p className="text-gray-300">
                    {selectedOrder.order.shippingCity}, {selectedOrder.order.shippingPostalCode}
                  </p>
                  <p className="text-gray-300">{selectedOrder.order.shippingCountry}</p>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Order Items</h3>
                <div className="space-y-2">
                  {selectedOrder.items.map((item: any) => (
                    <div key={item.id} className="bg-slate-700 p-3 rounded flex justify-between">
                      <div>
                        <p className="text-white font-medium">{item.titleSnapshot}</p>
                        <p className="text-gray-300">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white">{item.priceSnapshot} {selectedOrder.order.currency}</p>
                        <p className="text-gray-300">Total: {item.lineTotal} {selectedOrder.order.currency}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Total */}
              <div className="bg-slate-700 p-3 rounded">
                <div className="flex justify-between text-white">
                  <span>Subtotal:</span>
                  <span>{selectedOrder.order.subtotal} {selectedOrder.order.currency}</span>
                </div>
                <div className="flex justify-between text-white">
                  <span>Shipping:</span>
                  <span>{selectedOrder.order.shipping} {selectedOrder.order.currency}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg border-t border-slate-600 pt-2 mt-2">
                  <span>Total:</span>
                  <span>{selectedOrder.order.total} {selectedOrder.order.currency}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}