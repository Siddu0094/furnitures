// backend/Api/controllers/OrderController.js
const Order = require("../models/Order");

/**
 * CREATE ORDER
 * POST /order
 * Protected (auth)
 */
const createOrder = async (req, res) => {
  try {
    console.log("createOrder: req.user =", req.user);

    // ✅ FIX: always use _id from JWT
    const userId = req.user?._id;

    console.log("createOrder: userId =", userId);

    // ❌ if no user in token → reject
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized user" });
    }

    const {
      items,
      totalAmount,
      paymentMethod,
      shippingAddress,
    } = req.body;

    // ✅ validate items
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order items required" });
    }

    // ✅ validate amount
    if (typeof totalAmount !== "number") {
      return res.status(400).json({ message: "totalAmount must be a number" });
    }

    // ✅ create order
    const order = new Order({
      userId,
      items,
      totalAmount,
      paymentMethod,
      shippingAddress,
      status: "Pending",
    });

    await order.save();

    return res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (err) {
    console.error("createOrder error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

/**
 * GET USER ORDERS
 * GET /orders/user/:id
 */
const getUserOrders = async (req, res) => {
  try {
    const requestedUserId = req.params.id;
    const authUserId = req.user?._id;
    const isAdmin = req.user?.role === "admin";

    // allow only owner or admin
    if (!isAdmin && authUserId !== requestedUserId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const orders = await Order.find({ userId: requestedUserId }).sort({
      createdAt: -1,
    });

    return res.json(orders);
  } catch (err) {
    console.error("getUserOrders error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

/**
 * GET ALL ORDERS (ADMIN)
 * GET /orders
 */
const getAllOrders = async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate("userId", "UserName Email");

    return res.json(orders);
  } catch (err) {
    console.error("getAllOrders error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

/**
 * UPDATE ORDER STATUS (ADMIN)
 * PUT /orders/:id
 */
const updateOrderStatus = async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    const orderId = req.params.id;
    let { status, adminNotes } = req.body;

    console.log("updateOrderStatus:", { orderId, status });

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    // normalize status
    status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

    const validStatuses = [
      "Pending",
      "Approved",
      "Rejected",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
        allowed: validStatuses,
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    if (adminNotes) order.adminNotes = adminNotes;

    await order.save();

    return res.json({
      message: "Order updated successfully",
      order,
    });
  } catch (err) {
    console.error("updateOrderStatus error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
};