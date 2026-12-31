const express = require("express");
const mongoose = require("mongoose");
const Item = require("../models/Item");
const Bill = require("../models/Bill");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { items, customer, paid } = req.body;
    if (!items || items.length === 0) throw new Error("Add an item");
    let bill;

    // transaction: save everything, or nothing if there is an error
    await mongoose.connection.transaction(async (session) => {
      const lines = [];
      let total = 0;

      for (const line of items) {
        const qty = Number(line.quantity);
        if (!(qty > 0)) throw new Error("Wrong quantity");

        // reduce stock only if enough is available
        const item = await Item.findOneAndUpdate(
          { _id: line.id, quantity: { $gte: qty } },
          { $inc: { quantity: -qty } },
          { session });
        if (!item) throw new Error("Not enough stock or item not found");

        lines.push({ name: item.name, quantity: qty, price: item.price });
        total += qty * item.price; // price comes from database
      }

      const amountPaid = paid === undefined ? total : Number(paid);
      if (!(amountPaid >= 0 && amountPaid <= total))
        throw new Error("Wrong paid amount");
      if (amountPaid < total && !customer)
        throw new Error("Customer name is needed for credit");

      [bill] = await Bill.create([{ customer, items: lines, total,
        paid: amountPaid, due: total - amountPaid }], { session });
    });

    res.status(201).json(bill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  res.json(await Bill.find());
});

module.exports = router;