const express = require("express");
const router = express.Router();
const { auth, adminAuth } = require("../middleware/auth");
const {
  adminLogin,
  getPendingProducts,
  approveProduct,
  rejectProduct,
  getApprovedProducts,
  getRejectedProducts,
  getUsers,
  addSeller,
  getAnalytics,
  updateProductStatus,
   createProduct, 
} = require("../controllers/adminController");

// Admin login
router.post("/login", adminLogin);

// Product management
router.get("/products/pending", auth, adminAuth, getPendingProducts);
router.post("/products", auth, adminAuth, createProduct);
router.post("/products/approve/:id", auth, adminAuth, approveProduct);
router.post("/products/reject/:id", auth, adminAuth, rejectProduct);
router.put("/products/:id/status", auth, adminAuth, updateProductStatus);
router.get("/products/approved", auth, adminAuth, getApprovedProducts);
router.get("/products/rejected", auth, adminAuth, getRejectedProducts);

// User management
router.get("/users", auth, adminAuth, getUsers);

// Seller management
router.post("/add-seller", auth, adminAuth, addSeller);

// Analytics
router.get("/stats", auth, adminAuth, getAnalytics);
router.get("/revenue", auth, adminAuth, getAnalytics);

module.exports = router;
