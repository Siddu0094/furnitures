import React, { useState, useMemo, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const ProductsPage = () => {
  const products = useSelector((state) => state.products.products);
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '');
  }, [searchParams]);

  const categories = ['Sofa', 'Chairs', 'Commodes', 'Dressers', 'Tables', 'Beds'];

  const filtered = useMemo(() => {
    let result = products;

    if (selectedCategory) {
      result = result.filter(
        (p) => String(p.category).toLowerCase() === String(selectedCategory).toLowerCase()
      );
    }

    result = result.filter(
      (p) => (p.sale || p.price) >= priceRange[0] && (p.sale || p.price) <= priceRange[1]
    );

    if (sortBy === 'price-low') {
      result.sort((a, b) => (a.sale || a.price) - (b.sale || b.price));
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => (b.sale || b.price) - (a.sale || a.price));
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rate - a.rate);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.sold - a.sold);
    }

    return result;
  }, [products, selectedCategory, priceRange, sortBy]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-20 space-y-6">
          {/* Category Filter */}
          <div>
            <h3 className="font-bold text-lg mb-4">Category</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer hover:text-primary">
                <input
                  type="radio"
                  value=""
                  checked={selectedCategory === ''}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="cursor-pointer"
                />
                All Categories
              </label>
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <input
                    type="radio"
                    value={cat}
                    checked={selectedCategory === cat}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="cursor-pointer"
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div>
            <h3 className="font-bold text-lg mb-4">Price Range</h3>
            <div className="space-y-2">
              <div>
                <label className="text-sm text-gray-600">Min: PKR {priceRange[0].toLocaleString()}</label>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                  className="w-full cursor-pointer"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Max: PKR {priceRange[1].toLocaleString()}</label>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Sort By */}
          <div>
            <h3 className="font-bold text-lg mb-4">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>

          {/* Reset Button */}
          <button
            onClick={() => {
              setSelectedCategory('');
              setPriceRange([0, 500000]);
              setSortBy('newest');
            }}
            className="btn-primary w-full"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="lg:col-span-3">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            {selectedCategory ? `${selectedCategory}s` : 'All Products'}
          </h1>
          <p className="text-gray-600">{filtered.length} products found</p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-2xl text-gray-500 mb-4">No products found</p>
            <p className="text-gray-400">Try adjusting your filters or search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
