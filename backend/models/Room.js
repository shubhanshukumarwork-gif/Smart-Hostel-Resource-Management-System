const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  block: { type: String, default: "A" },
  floor: { type: Number, default: 1 },
  capacity: { type: Number, required: true, min: 1 },
  occupied: { type: Number, default: 0 },
  type: { type: String, enum: ["single", "double", "triple", "dormitory"], default: "double" },
  status: { type: String, enum: ["available", "full", "maintenance"], default: "available" }
});

module.exports = mongoose.model("Room", roomSchema);
