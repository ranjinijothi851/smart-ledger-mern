const express = require("express");
const Bill = require("../models/Bill");
const Payment = require("../models/Payment");
const router = express.Router();

// work out how much each customer still owes
async function getBalances() {
  const balances = {};
  const add = (name, amount) => {
    const key = name.trim().toLowerCase(); // "Ravi" = "ravi"
    balances[key] = (balances[key] || 0) + amount;
  };
  for (const b of await Bill.find({ due: { $gt: 0 } })) add(b.customer, b.due);
  for (const p of await Payment.find()) add(p.customer, -p.amount);
  return balances;
}

router.get("/", async (req, res) => {
  const balances = await getBalances();
  res.json(Object.entries(balances).map(([customer, amount]) => ({ customer, amount })));
});

// record a payment
router.post("/", async (req, res) => {
  try {
    const { customer, amount } = req.body;
    const owed = (await getBalances())[customer.trim().toLowerCase()] || 0;
    if (Number(amount) > owed) return res.status(400).json({ message: "Amount is more than the balance" });
    res.status(201).json(await Payment.create({ customer, amount }));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;