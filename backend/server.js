require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use("/items", require("./routes/items"));
app.use("/bills", require("./routes/bills"));
app.use("/credits", require("./routes/credits"));
app.use("/auth", require("./routes/auth"));
app.get("/", (req, res) => res.send("Smart Ledger backend is running"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server started on port 5000"));
  })
  .catch((error) => console.log("Connection failed:", error.message));