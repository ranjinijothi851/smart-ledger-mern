const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  customer: String,
  items: [{ name: String, quantity: Number, price: Number }],
  total: Number,
  paid: Number,
  due: Number // amount still to pay
}, { timestamps: true }); // saves date and time

module.exports = mongoose.model("Bill", billSchema);