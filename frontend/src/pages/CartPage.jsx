import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const total = cart.reduce((sum, item) => sum + item.sale * item.quantity, 0);
  const shippingCost = total > 5000 ? 0 : 500;
  const grandTotal = total + shippingCost;

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.success('Item removed from cart');
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure?')) {
      dispatch(clearCart());
      toast.success('Cart cleared');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">Start shopping to add items to your cart</p>
        <Link to="/products" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Shopping Cart ({cart.length} items)</h1>
          <button
            onClick={handleClearCart}
            className="text-red-500 hover:text-red-700 font-semibold"
          >
            Clear Cart
          </button>
        </div>

        {cart.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-lg shadow-md flex gap-4">
            {/* Product Image */}
            <img
              src={item.imageLink}
              alt={item.Name}
              className="w-24 h-24 object-cover rounded-lg"
            />

            {/* Product Info */}
            <div className="flex-grow">
              <Link to={`/products/${item.id}`} className="text-lg font-semibold hover:text-primary transition">
                {item.Name}
              </Link>
              <p className="text-gray-600 text-sm mt-1">{item.tags}</p>
              <p className="text-primary font-bold mt-2">
                PKR {item.sale.toLocaleString()} each
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                className="border border-gray-300 px-2 py-1 rounded hover:bg-gray-100"
              >
                −
              </button>
              <span className="w-8 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                className="border border-gray-300 px-2 py-1 rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>

            {/* Subtotal */}
            <div className="text-right">
              <p className="font-bold text-lg text-primary">
                PKR {(item.sale * item.quantity).toLocaleString()}
              </p>
              <button
                onClick={() => handleRemove(item.id)}
                className="text-red-500 hover:text-red-700 text-sm font-semibold mt-2"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-20">
        <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

        <div className="space-y-4 mb-6 border-b pb-6">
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
          {shippingCost > 0 && (
            <p className="text-xs text-gray-500">
              Free shipping on orders over PKR 5,000
            </p>
          )}
        </div>

        <div className="flex justify-between mb-6 text-xl font-bold">
          <span>Total</span>
          <span className="text-primary">PKR {grandTotal.toLocaleString()}</span>
        </div>

        <Link to="/checkout" className="btn-primary w-full block text-center mb-3">
          Proceed to Checkout
        </Link>

        <Link to="/products" className="btn-secondary w-full block text-center">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
