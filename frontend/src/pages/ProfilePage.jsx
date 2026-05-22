import React from 'react';
import { useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';

const ProfilePage = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        <div className="flex items-center gap-6 mb-8 pb-8 border-b">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-4xl font-bold">
            {user?.UserName?.[0] || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user?.UserName}</h2>
            <p className="text-gray-600">{user?.Email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-gray-600 text-sm mb-2">Email</h3>
            <p className="text-lg">{user?.Email}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-600 text-sm mb-2">Username</h3>
            <p className="text-lg">{user?.UserName}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-600 text-sm mb-2">Role</h3>
            <p className="text-lg capitalize">{user?.role || 'User'}</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <h3 className="text-xl font-bold mb-6">Account Settings</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-light hover:bg-gray-200 rounded transition">
              Edit Profile
            </button>
            <button className="w-full text-left px-4 py-3 bg-light hover:bg-gray-200 rounded transition">
              Change Password
            </button>
            <Link
              to="/order-history"
              className="w-full text-left px-4 py-3 bg-light hover:bg-gray-200 rounded transition block"
            >
              Order History
            </Link>
            <button className="w-full text-left px-4 py-3 bg-light hover:bg-gray-200 rounded transition">
              Saved Addresses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
