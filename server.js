const express = require("express");  // load Express
const app = express();               // create the app

// when someone visits "/", send this reply
app.get("/", (req, res) => {
  res.send("Smart Ledger backend is running");
});

// wait for requests on port 5000
app.listen(5000, () => {
  console.log("Server started on port 5000");
});