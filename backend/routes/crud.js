const express = require("express");
const { auth, allow } = require("../middleware/auth");
const Room = require("../models/Room");
const Student = require("../models/Student");
const Complaint = require("../models/Complaint");
const Fee = require("../models/Fee");
const Attendance = require("../models/Attendance");
const Visitor = require("../models/Visitor");
const Notice = require("../models/Notice");

const router = express.Router();
router.use(auth);

const resourceMap = {
  rooms: Room,
  students: Student,
  complaints: Complaint,
  fees: Fee,
  attendance: Attendance,
  visitors: Visitor,
  notices: Notice
};

for (const [path, Model] of Object.entries(resourceMap)) {
  router.get(`/${path}`, async (req, res) => {
    try {
      const data = await Model.find().populate("student", "name rollNo").populate("room", "roomNumber block").sort({ createdAt: -1, _id: -1 });
      res.json(data);
    } catch (e) { res.status(500).json({ message: e.message }); }
  });

  router.post(`/${path}`, allow("admin", "warden"), async (req, res) => {
    try {
      const item = await Model.create(req.body);
      res.status(201).json(item);
    } catch (e) { res.status(400).json({ message: e.message }); }
  });

  router.put(`/${path}/:id`, allow("admin", "warden"), async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) return res.status(404).json({ message: "Not found" });
      res.json(item);
    } catch (e) { res.status(400).json({ message: e.message }); }
  });

  router.delete(`/${path}/:id`, allow("admin"), async (req, res) => {
    try {
      await Model.findByIdAndDelete(req.params.id);
      res.json({ message: "Deleted" });
    } catch (e) { res.status(500).json({ message: e.message }); }
  });
}

router.get("/dashboard/stats", async (req, res) => {
  try {
    const [students, rooms, complaints, pendingFees] = await Promise.all([
      Student.countDocuments({ status: "active" }),
      Room.countDocuments(),
      Complaint.countDocuments({ status: { $ne: "resolved" } }),
      Fee.countDocuments({ status: "pending" })
    ]);
    const roomData = await Room.aggregate([{ $group: { _id: null, capacity: { $sum: "$capacity" }, occupied: { $sum: "$occupied" } } }]);
    const capacity = roomData[0]?.capacity || 0;
    const occupied = roomData[0]?.occupied || 0;
    res.json({ students, rooms, complaints, pendingFees, capacity, occupied, availableBeds: Math.max(capacity - occupied, 0) });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post("/students/:id/allocate", allow("admin", "warden"), async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    const room = await Room.findById(req.body.roomId);
    if (!student || !room) return res.status(404).json({ message: "Student or room not found" });
    if (room.status === "maintenance" || room.occupied >= room.capacity) return res.status(400).json({ message: "Room unavailable" });

    if (student.room) {
      const oldRoom = await Room.findById(student.room);
      if (oldRoom) {
        oldRoom.occupied = Math.max(oldRoom.occupied - 1, 0);
        oldRoom.status = oldRoom.occupied >= oldRoom.capacity ? "full" : "available";
        await oldRoom.save();
      }
    }
    student.room = room._id;
    await student.save();
    room.occupied += 1;
    room.status = room.occupied >= room.capacity ? "full" : "available";
    await room.save();
    res.json({ student, room });
  } catch (e) { res.status(400).json({ message: e.message }); }
});

module.exports = router;
