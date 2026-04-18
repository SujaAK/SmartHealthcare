const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const Appointment = require("../models/Appointment");
const mongoose = require("mongoose");
 
// GET /api/appointments?type=active|past  (patient's own appointments)
router.get("/", verifyToken, async (req, res) => {
  const { type } = req.query;
 
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const now = new Date();
 
    let appointments = await Appointment.find({ patientId: userId })
      .populate("patientId", "firstName lastName")
      .populate("doctorId", "name department")
      .sort({ date: -1 });
 
    if (type === "active") {
      appointments = appointments.filter(
        (a) => new Date(a.date) >= now
      );
    } else if (type === "past") {
      appointments = appointments.filter(
        (a) => new Date(a.date) < now
      );
    }
 
    const result = appointments.map((a) => ({
      id: a._id,
      patientName: a.patientId
        ? `${a.patientId.firstName} ${a.patientId.lastName}`
        : "Unknown",
      doctorName: a.doctorId ? a.doctorId.name : "Unknown",
      department: a.department,
      dateTime: `${new Date(a.date).toLocaleDateString()} ${a.time}`,
      status: a.status,
    }));
 
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});
 
// DELETE /api/appointments/:id  (patient cancels their own)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user.id,
    });
 
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
 
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment cancelled" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;
 