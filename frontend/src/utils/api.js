import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to headers if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API Endpoints
export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
};

export const blogsAPI = {
  getAll: () => api.get('/blogs'),
  getById: (id) => api.get(`/blogs/${id}`),
  getComments: (id) => api.get(`/blogs/comments/${id}`),
};

export const reviewAPI = {
  getAll: () => api.get('/Review'),
};

export const authAPI = {
  signup: (data) => api.post('/signup', data),
  signin: (data) => api.post('/signin', data),
  adminLogin: (data) => api.post('/admin/login', data),
  forgotPassword: (data) => api.post('/forgot-password', data),
  confirmCode: (data) => api.post('/confirmcode', data),
};

export const orderAPI = {
  create: (data) => api.post('/order', data),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  getByUser: (id) => api.get(`/orders/user/${id}`),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}`, { status }),
};
export const adminAPI = {
  // Dashboard analytics
  getStats: () => api.get("/admin/stats"),

  // Pending products
  getPendingProducts: () =>
    api.get("/admin/products/pending"),

  // Approve product
  approveProduct: (id) =>
    api.post(`/admin/products/approve/${id}`),

  // Reject product
  rejectProduct: (id) =>
    api.post(`/admin/products/reject/${id}`),

  // Update product status generically
  updateProductStatus: (id, status) =>
    api.put(`/admin/products/${id}/status`, { status }),

  // Create new product
  createProduct: (data) =>
    api.post("/admin/products", data),

  // Approved products
  getApprovedProducts: () =>
    api.get("/admin/products/approved"),

  // Rejected products
  getRejectedProducts: () =>
    api.get("/admin/products/rejected"),

  // Users
  getUsers: () =>
    api.get("/admin/users"),

  // Add seller
  addSeller: (data) =>
    api.post("/admin/add-seller", data),
};

export const paymentAPI = {
  createRazorpayOrder: (data) => api.post("/razorpay/order", data),
};

export default api;
