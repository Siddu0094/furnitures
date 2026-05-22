import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { adminAPI, orderAPI } from "../utils/api";

const AdminPage = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [analytics, setAnalytics] = useState(null);
  const [productsByStatus, setProductsByStatus] = useState({
    pending: [],
    approved: [],
    rejected: [],
  });
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    usage: "",
    image: "",
  });
  const [addingProduct, setAddingProduct] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "admin") {
      navigate("/login");
      return;
    }

    fetchAdminData();
  }, [isAuthenticated, user, navigate]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);

      const [statsResponse, pendingResponse, approvedResponse, rejectedResponse, ordersResponse] =
        await Promise.all([
          adminAPI.getStats(),
          adminAPI.getPendingProducts(),
          adminAPI.getApprovedProducts(),
          adminAPI.getRejectedProducts(),
          orderAPI.getAll(),
        ]);

      setAnalytics(statsResponse.data);
      setProductsByStatus({
        pending: pendingResponse.data,
        approved: approvedResponse.data,
        rejected: rejectedResponse.data,
      });
      setOrders(ordersResponse.data);
    } catch (err) {
      console.log(err);
      setError("Unable to load admin dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await adminAPI.updateProductStatus(id, status);
      alert(`Product status updated to ${status}`);
      fetchAdminData();
    } catch (error) {
      console.log(error);
      alert("Unable to update product status");
    }
  };

  const handleOrderStatusChange = async (id, status) => {
    try {
      await orderAPI.updateOrderStatus(id, status);
      alert(`Order status updated to ${status}`);
      // Refresh admin data and notify other tabs/pages to refresh
      fetchAdminData(); // Auto-refresh data after status change
      try {
        localStorage.setItem('orderUpdate', Date.now().toString());
      } catch (e) {
        console.warn('Unable to write orderUpdate to localStorage', e);
      }
    } catch (error) {
      console.error("Order status update error:", error);
      const message =
        error?.response?.data?.message || error?.message || "Unable to update order status";
      alert(message);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.description || !newProduct.price || !newProduct.category || !newProduct.usage || !newProduct.image) {
      alert("Please fill all fields");
      return;
    }

    try {
      setAddingProduct(true);
      await adminAPI.createProduct({
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        category: newProduct.category,
        usage: newProduct.usage,
        image: newProduct.image,
      });
      alert("Product added successfully");
      setNewProduct({ name: "", description: "", price: "", category: "", usage: "", image: "" });
      setShowAddProduct(false);
      fetchAdminData(); // Refresh data after adding product
    } catch (error) {
      console.error("Error adding product:", error);
      alert(error?.response?.data?.message || "Unable to add product");
    } finally {
      setAddingProduct(false);
    }
  };

  const products = productsByStatus[activeTab] || [];

  if (loading) {
    return (
      <div className="text-center py-10 text-xl font-semibold">
        Loading Admin Dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500 text-xl">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back, {user?.email || "Admin"}
        </p>
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-100 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Users</h2>
          <p className="text-3xl font-bold text-blue-700">
            {analytics?.totalUsers}
          </p>
        </div>

        <div className="bg-green-100 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Sellers</h2>
          <p className="text-3xl font-bold text-green-700">
            {analytics?.totalSellers}
          </p>
        </div>

        <div className="bg-purple-100 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Products</h2>
          <p className="text-3xl font-bold text-purple-700">
            {analytics?.totalProducts}
          </p>
        </div>
      </div>

      {/* Product Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Approved Products</h3>
          <p className="text-3xl font-bold text-green-600">
            {analytics?.approvedCount}
          </p>
        </div>

        <div className="bg-yellow-50 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Pending Products</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {analytics?.pendingCount}
          </p>
        </div>

        <div className="bg-red-50 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Rejected Products</h3>
          <p className="text-3xl font-bold text-red-600">
            {analytics?.rejectedCount}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold">Product Approvals</h2>
            <p className="text-sm text-gray-500">
              Use the tabs to manage products by status.
            </p>
          </div>
          <div className="flex gap-2">
            {['pending', 'approved', 'rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {products.length === 0 ? (
          <p className="text-gray-500">No products found for this status.</p>
        ) : (
          products.map((product) => (
            <div
              key={product._id}
              className="border p-4 rounded-lg mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              {product.images && product.images.length > 0 && (
                <div className="w-full md:w-48 flex-shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-40 w-full object-cover rounded-lg border"
                  />
                </div>
              )}
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-gray-600 mt-2">{product.description}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Seller: {product.sellerId?.name || 'Unknown Seller'}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Category: <span className="font-semibold">{product.category || 'N/A'}</span>
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Usage: <span className="font-semibold">{product.usage || 'N/A'}</span>
                </p>
                <p className="text-sm font-semibold text-blue-600 mt-2">
                  Price: ₹{product.price}
                </p>
                <p className="text-sm mt-1 text-gray-500">
                  Current status: <span className="font-semibold">{product.status}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeTab !== 'approved' && (
                  <button
                    onClick={() => handleStatusChange(product._id, 'approved')}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                  >
                    Approve
                  </button>
                )}
                {activeTab !== 'rejected' && (
                  <button
                    onClick={() => handleStatusChange(product._id, 'rejected')}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Reject
                  </button>
                )}
                {activeTab !== 'pending' && (
                  <button
                    onClick={() => handleStatusChange(product._id, 'pending')}
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                  >
                    Set Pending
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Product Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Add New Product</h2>
          <button
            onClick={() => setShowAddProduct(!showAddProduct)}
            className={`px-4 py-2 rounded text-white ${
              showAddProduct ? "bg-red-500 hover:bg-red-600" : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {showAddProduct ? "Cancel" : "Add Product"}
          </button>
        </div>

        {showAddProduct && (
          <form onSubmit={handleAddProduct} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Product Name</label>
              <input
                type="text"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                placeholder="Enter product name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                placeholder="Enter product description"
                rows="4"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Price (PKR)</label>
              <input
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                placeholder="Enter price"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Image URL</label>
              <input
                type="text"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                placeholder="Enter image URL"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Category</label>
              <input
                type="text"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                placeholder="Enter category"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Usage</label>
              <input
                type="text"
                value={newProduct.usage}
                onChange={(e) => setNewProduct({ ...newProduct, usage: e.target.value })}
                placeholder="Enter usage details"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={addingProduct}
                className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
              >
                {addingProduct ? "Adding..." : "Add Product"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddProduct(false);
                  setNewProduct({ name: "", description: "", price: "" });
                }}
                className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
              >
                Reset
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Order Requests</h2>
          <p className="text-sm text-gray-500">
            Review and accept or reject user orders placed through checkout.
          </p>
        </div>

        {/* Order Status Counts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg shadow">
            <h3 className="text-sm font-semibold text-gray-600">Total Orders</h3>
            <p className="text-2xl font-bold text-blue-600">{orders.length}</p>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg shadow">
            <h3 className="text-sm font-semibold text-gray-600">Pending Orders</h3>
            <p className="text-2xl font-bold text-yellow-600">
              {orders.filter((o) => o.status === "Pending").length}
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg shadow">
            <h3 className="text-sm font-semibold text-gray-600">Approved Orders</h3>
            <p className="text-2xl font-bold text-green-600">
              {orders.filter((o) => o.status === "Approved").length}
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <p className="text-gray-500">No order requests available.</p>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="border p-4 rounded-lg mb-4 flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold">Order ID</p>
                  <p className="text-gray-700">{order._id}</p>
                </div>
                <div>
                  <p className="font-semibold">Customer</p>
                  <p className="text-gray-700">{order.userId?.UserName || order.userId?.Email || 'Unknown'}</p>
                </div>
                <div>
                  <p className="font-semibold">Total Amount</p>
                  <p className="text-gray-700">PKR {order.totalAmount?.toLocaleString()}</p>
                </div>
                <div>
                  <p className="font-semibold">Status</p>
                  <p className="text-gray-700">{order.status}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-semibold">Items</p>
                {order.items?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm text-gray-700">
                    <span>{item.name} x{item.qty}</span>
                    <span>PKR {item.price?.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {order.status === 'Pending' && (
                  <>
                    <button
                      onClick={() => handleOrderStatusChange(order._id, 'Approved')}
                      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleOrderStatusChange(order._id, 'Rejected')}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </>
                )}
                {order.status !== 'Pending' && (
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-700">
                    {order.status}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminPage;