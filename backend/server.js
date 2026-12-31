require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.get("/", (req, res) => {
  res.send("Smart Ledger backend is running");
});
const Item = require("./models/Item");
app.use(express.json()); // read data sent as JSON

// add an item
app.post("/items", async (req, res) => {
  try {
    res.status(201).json(await Item.create(req.body));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// show all items
app.get("/items", async (req, res) => {
  res.json(await Item.find());
});
// update an item using its id
app.put("/items/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body,
      { returnDocument: "after", runValidators: true }); // return new, check rules
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// delete an item using its id
app.delete("/items/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server started on port 5000"));
  })
  .catch((error) => console.log("Connection failed:", error.message));