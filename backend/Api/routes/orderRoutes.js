// backend/Api/routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/OrderController");
const { auth, adminAuth } = require("../middleware/auth"); // verifies token and admin privileges

// Create order (user) - POST /order
router.post("/order", auth, createOrder);

// Get orders for a user - GET /orders/user/:id
router.get("/orders/user/:id", auth, getUserOrders);

// Admin: get all orders - GET /orders
router.get("/orders", auth, adminAuth, getAllOrders);

// Admin: update order status - PUT /orders/:id
router.put("/orders/:id", auth, adminAuth, updateOrderStatus);

module.exports = router;
