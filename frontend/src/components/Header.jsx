import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../redux/slices/authSlice';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const cart = useSelector((state) => state.cart.items);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="bg-primary text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
          <span className="text-3xl">🪑</span> FurniPro
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link to="/products" className="hover:text-secondary transition">
            Shop
          </Link>
          <Link to="/sellers" className="hover:text-secondary transition">
            Sellers
          </Link>
          <Link to="/blogs" className="hover:text-secondary transition">
            Blog
          </Link>
          <Link to="/cart" className="flex items-center gap-1 hover:text-secondary transition">
            🛒 Cart {cart.length > 0 && <span className="bg-secondary px-2 py-1 rounded">({cart.length})</span>}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm">Welcome, {user?.UserName}</span>
              <Link to="/profile" className="hover:text-secondary transition">
                👤 Profile
              </Link>
              <button
                onClick={handleLogout}
                className="bg-secondary px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="bg-secondary px-4 py-2 rounded hover:bg-secondary transition">
                Login
              </Link>
              <Link to="/register" className="border border-white px-4 py-2 rounded hover:bg-secondary transition">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        <div className="md:hidden flex gap-2 items-center">
          <Link to="/cart" className="text-xl">
            🛒 ({cart.length})
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
