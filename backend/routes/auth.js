const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) return res.status(400).json({ message: "All fields are required" });
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) return res.status(400).json({ message: "Username or email already taken" });
    const user = await User.create({ username, email, password });
    res.status(201).json({ _id: user._id, username: user.username, email: user.email, avatarColor: user.avatarColor, token: generateToken(user._id) });
  } catch (error) {
    res.status(500).json({ message: "Server error during registration" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required" });
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });
    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });
    res.json({ _id: user._id, username: user.username, email: user.email, avatarColor: user.avatarColor, token: generateToken(user._id) });
  } catch (error) {
    res.status(500).json({ message: "Server error during login" });
  }
});

router.get("/me", protect, async (req, res) => {
  res.json({ _id: req.user._id, username: req.user.username, email: req.user.email, avatarColor: req.user.avatarColor });
});

router.get("/users", protect, async (req, res) => {
  try {
    const users = await User.find().select("username avatarColor isOnline lastSeen").sort({ username: 1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

module.exports = router;
