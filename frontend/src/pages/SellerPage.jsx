import React from 'react';
import { Link } from 'react-router-dom';

const sellers = [
  {
    id: 1,
    name: 'FurniPro Store',
    email: 'contact@furnipro.com',
    phone: '+92 300 1234567',
    bio: 'Premium furniture seller specializing in sofas, beds, and living room sets.',
  },
  {
    id: 2,
    name: 'Comfort Homes',
    email: 'support@comforthomes.com',
    phone: '+92 300 9876543',
    bio: 'Quality chairs, tables, and ergonomic solutions for modern spaces.',
  },
  {
    id: 3,
    name: 'Luxury Living',
    email: 'hello@luxuryliving.pk',
    phone: '+92 301 5554433',
    bio: 'Curated furniture collections designed for luxury homes and apartments.',
  },
];

const SellerPage = () => {
  return (
    <div className="space-y-8">
      <div className="bg-primary text-white rounded-lg p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Our Sellers</h1>
        <p className="text-xl">Browse trusted furniture sellers and get expert support for your purchase.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sellers.map((seller) => (
          <div key={seller.id} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-2">{seller.name}</h2>
            <p className="text-gray-600 mb-4">{seller.bio}</p>
            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <span className="font-semibold">Email:</span> {seller.email}
              </p>
              <p>
                <span className="font-semibold">Phone:</span> {seller.phone}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-block mt-6 bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition"
            >
              Contact Seller
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerPage;
