import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
    toast.success('Added to cart!');
    setQuantity(1);
  };

  const discountPercent = product.discount
    ? Math.round(((product.price - product.sale) / product.price) * 100)
    : 0;

  return (
    <div className="card p-4">
      <div className="relative mb-4">
        <img
          src={product.imageLink}
          alt={product.Name}
          className="w-full h-48 object-cover rounded-lg"
        />
        {product.discount && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            -{discountPercent}%
          </div>
        )}
        <div className="absolute top-2 left-2 bg-yellow-400 text-dark px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
          ⭐ {product.rate}
        </div>
      </div>

      <Link to={`/products/${product.id}`}>
        <h3 className="font-semibold text-lg mb-2 hover:text-primary transition line-clamp-2">
          {product.Name}
        </h3>
      </Link>

      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {product.description}
      </p>

      <div className="flex items-center gap-2 mb-3">
        {product.discount ? (
          <>
            <span className="text-lg font-bold text-primary">
              PKR {product.sale.toLocaleString()}
            </span>
            <span className="text-sm line-through text-gray-400">
              PKR {product.price.toLocaleString()}
            </span>
          </>
        ) : (
          <span className="text-lg font-bold text-primary">
            PKR {product.price.toLocaleString()}
          </span>
        )}
      </div>

      <div className="text-xs text-gray-500 mb-3">
        Stock: {product.count} | Sold: {product.sold}
      </div>

      <div className="flex gap-2 items-center mb-3">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="border border-gray-300 px-2 py-1 rounded hover:bg-gray-100"
        >
          −
        </button>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="border border-gray-300 px-2 py-1 rounded w-12 text-center"
        />
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="border border-gray-300 px-2 py-1 rounded hover:bg-gray-100"
        >
          +
        </button>
      </div>

      <button
        onClick={handleAddToCart}
        className="btn-primary w-full mb-2"
      >
        🛒 Add to Cart
      </button>

      <Link
        to={`/products/${product.id}`}
        className="btn-secondary w-full text-center block"
      >
        View Details
      </Link>
    </div>
  );
};

export default ProductCard;
