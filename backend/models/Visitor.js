const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  visitorName: { type: String, required: true },
  relation: String,
  phone: String,
  purpose: String,
  checkIn: { type: Date, default: Date.now },
  checkOut: Date
});

module.exports = mongoose.model("Visitor", visitorSchema);
