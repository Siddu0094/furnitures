import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearCart } from '../redux/slices/cartSlice';
import { orderAPI } from '../utils/api';
import { toast } from 'react-toastify';

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart.items);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: '',
    email: user?.Email || '',
    phone: '',
    address: '',
    city: '',
    country: '',
    paymentMethod: 'cod',
  });
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.sale * item.quantity, 0);
  const shippingCost = total > 5000 ? 0 : 500;
  const grandTotal = total + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <Link to="/products" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Please sign in to checkout</h1>
        <Link to="/login" className="btn-primary inline-block">
          Sign In
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const loadRazorpayScript = (src) => {
    return new Promise((resolve) => {
      const existingScript = document.querySelector(`script[src="${src}"]`);
      if (existingScript) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const createOrderPayload = () => ({
    items: cart.map((item) => ({
      productId: item.id,
      name: item.Name,
      qty: item.quantity,
      price: item.sale,
      image: item.image || item.Image || '',
      category: item.category || item.Category || '',
    })),
    totalAmount: grandTotal,
    paymentMethod: formData.paymentMethod === 'cod' ? 'Cash' : 'Razorpay',
    shippingAddress: {
      firstName: formData.firstName,
      LastName: formData.lastName,
      Email: formData.email,
      Phone: formData.phone,
      Country: formData.country,
      Town: formData.city,
      address: formData.address,
      Code: '',
    },
  });

  const handleCreateOrder = async (paymentMethod) => {
    const orderData = { ...createOrderPayload(), paymentMethod };
    const response = await orderAPI.create(orderData);
    return response.data;
  };

  const handleRazorpayPayment = async () => {
    const res = await loadRazorpayScript('https://checkout.razorpay.com/v1/checkout.js');

    if (!res) {
      toast.error('Failed to load Razorpay. Please try again.');
      setLoading(false);
      return;
    }

    const amountInPaise = grandTotal * 100;

    const options = {
      key:process.env.REACT_APP_RAZORPAY_KEY_ID,
      amount: amountInPaise,
      currency: 'INR',
      name: 'FurniPro',
      description: 'Furniture purchase',
      image: 'https://your-site-logo-url.com/logo.png',
      handler: async function (response) {
        try {
          await handleCreateOrder('Razorpay');
          toast.success('Payment successful and order placed!');
          dispatch(clearCart());
          navigate('/');
        } catch (orderError) {
          console.error('Order creation after payment failed:', orderError);
          toast.error('Payment succeeded but order saving failed. Contact support.');
        }
      },
      prefill: {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: '#0b74de',
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (formData.paymentMethod === 'cod') {
      try {
        const response = await handleCreateOrder('Cash');
        toast.success(response.message || 'Order placed successfully!');
        dispatch(clearCart());
        navigate('/');
      } catch (error) {
        console.error('Order creation error:', error);
        const message =
          error?.response?.data?.message || error?.message || 'Failed to place order';
        toast.error(message);
      } finally {
        setLoading(false);
      }
    } else {
      await handleRazorpayPayment();
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Checkout Form */}
      <div className="lg:col-span-2">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold mb-6">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shipping Information */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-semibold mb-2">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="border-t pt-6">
              <h2 className="text-2xl font-bold mb-4">Payment Method</h2>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer p-3 border rounded hover:bg-light">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="cursor-pointer"
                  />
                  <div>
                    <p className="font-semibold">Cash on Delivery</p>
                    <p className="text-sm text-gray-600">Pay when you receive your order</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-3 border rounded hover:bg-light">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="razorpay"
                    checked={formData.paymentMethod === 'razorpay'}
                    onChange={handleChange}
                    className="cursor-pointer"
                  />
                  <div>
                    <p className="font-semibold">Razorpay</p>
                    <p className="text-sm text-gray-600">Secure online payment via Razorpay</p>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full text-lg py-3 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-20">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4 max-h-64 overflow-y-auto mb-6 pb-6 border-b">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <div>
                  <p className="font-semibold">{item.Name}</p>
                  <p className="text-gray-600">x{item.quantity}</p>
                </div>
                <p className="font-semibold">
                  PKR {(item.sale * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">PKR {total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping</span>
              <span className="font-semibold">
                {shippingCost === 0 ? (
                  <span className="text-green-600">FREE</span>
                ) : (
                  `PKR ${shippingCost}`
                )}
              </span>
            </div>
          </div>

          <div className="flex justify-between text-xl font-bold border-t pt-4">
            <span>Total</span>
            <span className="text-primary">PKR {grandTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
