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
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server started on port 5000"));
  })
  .catch((error) => console.log("Connection failed:", error.message));