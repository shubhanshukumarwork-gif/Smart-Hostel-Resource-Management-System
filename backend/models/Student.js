const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true, unique: true },
  email: String,
  phone: String,
  course: String,
  year: Number,
  guardianName: String,
  guardianPhone: String,
  room: { type: mongoose.Schema.Types.ObjectId, ref: "Room", default: null },
  status: { type: String, enum: ["active", "inactive"], default: "active" },
  joinedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Student", studentSchema);
