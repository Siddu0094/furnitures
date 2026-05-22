import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const products = useSelector((state) => state.products.products);
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
    toast.success('Added to cart!');
    setQuantity(1);
  };

  const discountPercent = product.discount
    ? Math.round(((product.price - product.sale) / product.price) * 100)
    : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Product Image */}
      <div className="bg-white p-8 rounded-lg shadow-md sticky top-20 h-fit">
        <div className="relative mb-4">
          <img
            src={product.imageLink}
            alt={product.Name}
            className="w-full h-96 object-cover rounded-lg"
          />
          {product.discount && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-lg font-bold">
              -{discountPercent}%
            </div>
          )}
        </div>

        {/* Stock Status */}
        <div className="p-4 bg-light rounded-lg mb-4">
          <p className="text-sm text-gray-600 mb-2">
            In Stock: <span className="font-bold text-primary">{product.count} units</span>
          </p>
          <p className="text-sm text-gray-600">
            Sold: <span className="font-bold text-secondary">{product.sold} units</span>
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">⭐</span>
          <span className="text-lg font-bold">{product.rate}/5</span>
          <span className="text-gray-600">({product.reviews} reviews)</span>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        {/* Title and Price */}
        <div>
          <h1 className="text-4xl font-bold mb-2">{product.Name}</h1>
          <p className="text-gray-600 text-lg mb-4">{product.tags}</p>

          <div className="flex items-center gap-4 mb-4">
            {product.discount ? (
              <>
                <div className="text-4xl font-bold text-primary">
                  PKR {product.sale.toLocaleString()}
                </div>
                <div className="text-2xl line-through text-gray-400">
                  PKR {product.price.toLocaleString()}
                </div>
                <div className="bg-red-500 text-white px-3 py-1 rounded font-bold">
                  Save {discountPercent}%
                </div>
              </>
            ) : (
              <div className="text-4xl font-bold text-primary">
                PKR {product.price.toLocaleString()}
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-700 text-lg">{product.description}</p>
        </div>

        {/* Add to Cart */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <label className="block mb-4">
            <span className="text-lg font-semibold mb-2 block">Quantity:</span>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="border border-gray-300 px-4 py-2 rounded w-16 text-center"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </label>

          <button
            onClick={handleAddToCart}
            disabled={product.count === 0}
            className="btn-primary w-full text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🛒 Add to Cart
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('description')}
              className={`flex-1 py-3 font-semibold ${
                activeTab === 'description'
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-600'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 py-3 font-semibold ${
                activeTab === 'reviews'
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-600'
              }`}
            >
              Reviews ({product.reviews})
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'description' && (
              <div>
                <h3 className="text-xl font-bold mb-4">Product Details</h3>
                <p className="text-gray-700">{product.description}</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
                {product.comments && product.comments.length > 0 ? (
                  <div className="space-y-4">
                    {product.comments.map((comment, index) => (
                      <div key={index} className="border-b pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold">{comment.Name}</p>
                            <p className="text-sm text-gray-500">{comment.date}</p>
                          </div>
                          <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                        </div>
                        <p className="text-gray-700">{comment.Comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
