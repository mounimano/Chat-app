const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String, default: "", maxlength: 200 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  icon: { type: String, default: "??" }
}, { timestamps: true });

module.exports = mongoose.model("Room", roomSchema);
