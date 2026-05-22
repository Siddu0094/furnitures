import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { orderAPI } from '../utils/api';

const OrderHistoryPage = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const userId = user?.id || user?._id;
        if (!userId) {
          setError('Unable to determine user ID for order history.');
          return;
        }

        const response = await orderAPI.getByUser(userId);
        setOrders(response.data);
      } catch (err) {
        console.error('Error fetching order history:', err);
        setError('Unable to load your order history.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();

    // Polling fallback: refresh every 15 seconds
    const interval = setInterval(() => {
      fetchOrders();
    }, 15000);

    // Listen for order updates from other tabs (admin actions)
    const handleStorage = (e) => {
      if (e.key === 'orderUpdate') {
        fetchOrders();
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorage);
    };
  }, [isAuthenticated, user]);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-2">My Orders</h1>
        <p className="text-gray-600">Track the status of your orders and view details for each purchase.</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {loading ? (
          <div className="text-center py-10 text-xl font-semibold">Loading your orders...</div>
        ) : error ? (
          <div className="text-center py-10 text-red-500 text-xl">{error}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-10 text-gray-600 text-xl">You have no orders yet.</div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="border rounded-lg p-6">
                <div className="flex flex-col lg:flex-row lg:justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="font-semibold">{order._id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-white bg-blue-600">
                      {order.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total</p>
                    <p className="font-semibold">PKR {order.totalAmount?.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Placed</p>
                    <p className="font-semibold">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-gray-500">Shipping Address</p>
                    <p className="mt-2 text-gray-700">
                      {order.shippingAddress?.firstName} {order.shippingAddress?.LastName}
                      <br />
                      {order.shippingAddress?.address}
                      <br />
                      {order.shippingAddress?.Town}, {order.shippingAddress?.Country}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Payment</p>
                    <p className="mt-2 text-gray-700">{order.paymentMethod}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-sm text-gray-500 mb-2">Order update</p>
                  {order.status === 'Approved' && (
                    <p className="text-green-700 font-semibold">
                      Your order has been accepted and is now being processed.
                    </p>
                  )}
                  {order.status === 'Rejected' && (
                    <p className="text-red-700 font-semibold">
                      Your order has been rejected by the admin.
                    </p>
                  )}
                  {order.status === 'Pending' && (
                    <p className="text-yellow-700 font-semibold">
                      Your order is waiting for admin approval.
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <p className="text-sm text-gray-500 mb-3">Items</p>
                  <div className="space-y-3">
                    {order.items?.map((item, index) => (
                      <div key={index} className="flex justify-between gap-4 text-gray-700">
                        <span>{item.name} x{item.qty}</span>
                        <span>PKR {item.price?.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
