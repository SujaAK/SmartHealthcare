const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const BloodDonor = require("../models/BloodDonor");
const Feedback = require("../models/Feedback");
const User = require("../models/User");
const verifyToken = require("../middleware/verifyToken");
const roleCheck = require("../middleware/role");
 
// All admin routes are protected
router.use(verifyToken, roleCheck(["admin"]));
 
// GET /api/admin/analytics
router.get("/analytics", async (req, res) => {
  try {
    const totalAppointments = await Appointment.countDocuments();
    const completed = await Appointment.countDocuments({ status: "completed" });
    const pending = await Appointment.countDocuments({ status: "pending" });
    const cancelled = await Appointment.countDocuments({ status: "cancelled" });
 
    const donors = await BloodDonor.find();
    const bloodGroups = {};
    donors.forEach((d) => {
      bloodGroups[d.bloodGroup] = (bloodGroups[d.bloodGroup] || 0) + 1;
    });
 
    const feedbacks = await Feedback.find();
    let totalRating = 0;
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    feedbacks.forEach((f) => {
      const rating = Number(f.rating);
      totalRating += rating;
      if (distribution[rating] !== undefined) distribution[rating]++;
    });
 
    const avgRating = feedbacks.length
      ? (totalRating / feedbacks.length).toFixed(1)
      : 0;
 
    const totalPatients = await User.countDocuments({ role: "patient" });
    const totalDoctors = await User.countDocuments({ role: "doctor" });
 
    res.json({
      appointments: { total: totalAppointments, completed, pending, cancelled },
      bloodDonors: { total: donors.length, byGroup: bloodGroups },
      feedback: { averageRating: avgRating, distribution },
      users: { totalPatients, totalDoctors },
    });
 
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});
 
// GET /api/admin/appointments - all appointments
router.get("/appointments", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "firstName lastName email")
      .populate("doctorId", "name department")
      .sort({ createdAt: -1 });
 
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
    res.status(500).json({ message: err.message });
  }
});
 
// PUT /api/admin/appointments/:id - update status
router.put("/appointments/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Status updated", appointment: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
// DELETE /api/admin/appointments/:id
router.delete("/appointments/:id", async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
 
module.exports = router;
 