const express = require("express");
const Message = require("../models/Message");
const Room = require("../models/Room");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
router.use(protect);

router.get("/rooms", async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: 1 });
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch rooms" });
  }
});

router.post("/rooms", async (req, res) => {
  try {
    const { name, description, icon } = req.body;
    if (!name) return res.status(400).json({ message: "Room name is required" });
    const existingRoom = await Room.findOne({ name: name.trim() });
    if (existingRoom) return res.status(400).json({ message: "Room name already exists" });
    const room = await Room.create({ name: name.trim(), description: description || "", icon: icon || "??", createdBy: req.user._id });
    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: "Failed to create room" });
  }
});

router.get("/:roomId", async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: "Room not found" });
    const messages = await Message.find({ room: roomId, isDeleted: false })
      .populate("sender", "username avatarColor")
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(messages.reverse());
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch messages" });
  }
});

module.exports = router;
