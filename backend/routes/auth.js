const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// give the browser a login pass (token) for 1 day
function sendToken(res, user) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.cookie("token", token, { httpOnly: true, sameSite: "strict", maxAge: 86400000 });
  res.json({ username: user.username });
}

// create the owner account (only one)
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (await User.countDocuments()) return res.status(403).json({ message: "Owner already exists" });
  if (!username || !password || password.length < 6)
    return res.status(400).json({ message: "Password needs 6 or more characters" });
  const user = await User.create({ username, password: await bcrypt.hash(password, 10) });
  sendToken(res, user);
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username: String(username) });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: "Wrong username or password" });
  sendToken(res, user);
});

module.exports = router;