
import Razorpay from "razorpay";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed"
    });
  }

  try {
    const { amount } = req.body;

    if (!Number.isInteger(amount) || amount < 100) {
      return res.status(400).json({
        message: "Minimum amount is 100 paise"
      });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    const order = await razorpay.orders.create({
      amount: amount,
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    });

    return res.status(200).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency
    });

  } catch (error) {
    console.error("Create order error:", error);

    if (error.statusCode === 401) {
      return res.status(401).json({
        message: "Razorpay authentication failed"
      });
    }

    return res.status(500).json({
      message: "Unable to create payment order"
    });
  }
}
