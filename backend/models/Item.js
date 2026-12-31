const mongoose = require("mongoose");

// what every stock item must have
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 0 },
  price: { type: Number, required: true, min: 0 }
});

module.exports = mongoose.model("Item", itemSchema);