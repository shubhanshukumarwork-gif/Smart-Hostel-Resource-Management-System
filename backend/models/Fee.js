const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ["hostel", "mess", "security", "fine", "other"], default: "hostel" },
  status: { type: String, enum: ["pending", "paid"], default: "pending" },
  dueDate: Date,
  paidAt: Date,
  transactionId: String
});

module.exports = mongoose.model("Fee", feeSchema);
