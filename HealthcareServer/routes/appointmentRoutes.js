const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const verifyToken = require('../middleware/verifyToken');

router.post('/', verifyToken, async (req, res) => {
  try {
    const { department, date, time } = req.body;
    const patientId = req.user.id;

    if (req.user.role !== "patient") {
      return res.status(403).json({ message: "Only patients can book appointments" });
    }

    if (!department || !date || !time) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const existing = await Appointment.findOne({
      patientId,
      date,
      time
    });

    if (existing) {
      return res.status(409).json({ message: "Already booked at this time" });
    }

    const dayName = new Date(date).toLocaleString('en-US', {
      weekday: 'long'
    });

    const doctors = await Doctor.find({ department });

    if (!doctors.length) {
      return res.status(404).json({ message: "No doctors found" });
    }

    const availableDoctor = doctors.find(doc =>
      doc.availability?.some(slot =>
        slot.day === dayName &&
        time >= slot.startTime &&
        time <= slot.endTime
      )
    );

    if (!availableDoctor) {
      return res.status(404).json({ message: "No doctor available" });
    }

    const appointment = new Appointment({
      patientId,
      doctorId: availableDoctor._id,
      department,
      date: new Date(date),
      time,
      status: "pending"
    });

    await appointment.save();

    res.status(201).json({
      message: "Appointment booked",
      appointment
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;