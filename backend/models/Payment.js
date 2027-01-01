const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  customer: { type: String, required: true },
  amount: { type: Number, required: true, min: 1 }
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);