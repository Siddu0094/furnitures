import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const categories = ['Sofa', 'Chairs', 'Commodes', 'Dressers', 'Tables', 'Beds'];

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="text-primary font-semibold">Categories:</div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products?category=${category}`}
                className="text-gray-700 hover:text-primary transition px-3 py-1 rounded hover:bg-light"
              >
                {category}
              </Link>
            ))}
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary transition px-3 py-1 rounded hover:bg-light font-semibold"
            >
              All Products
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-3 flex flex-col gap-2">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products?category=${category}`}
                className="text-gray-700 hover:text-primary transition px-3 py-2 rounded hover:bg-light block"
              >
                {category}
              </Link>
            ))}
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary transition px-3 py-2 rounded hover:bg-light font-semibold block"
            >
              All Products
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
