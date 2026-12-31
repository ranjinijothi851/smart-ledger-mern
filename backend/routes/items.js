const express = require("express");
const Item = require("../models/Item"); // ".." means one folder up
const router = express.Router();        // a group of routes

// show all items
router.get("/", async (req, res) => {
  res.json(await Item.find());
});

// add an item
router.post("/", async (req, res) => {
  try {
    res.status(201).json(await Item.create(req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// update an item
router.put("/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body,
      { returnDocument: "after", runValidators: true });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// delete an item
router.delete("/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;