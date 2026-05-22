const razorpay = require("../utils/razorpay");

const createRazorpayOrder = async (req, res) => {
  try {
    let { amount } = req.body;

    // ✅ VALIDATION (VERY IMPORTANT)
    if (!amount || isNaN(amount)) {
      return res.status(400).json({
        message: "Valid amount is required",
      });
    }

    const options = {
      amount: Math.round(amount * 100), // safer conversion
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("❌ Razorpay order error:", error);

    return res.status(500).json({
      message: "Razorpay order creation failed",
      error: error.message,
    });
  }
};

module.exports = { createRazorpayOrder };