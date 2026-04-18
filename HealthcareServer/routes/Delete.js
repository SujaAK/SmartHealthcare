const express = require('express');
const Appointment = require('../models/Appointment');
const router = express.Router();

router.put('/:id', async (req, res) => {
  const { action } = req.body;

  if (action === 'delete') {
    try {
      const deleted = await Appointment.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: "Appointment not found" });
      return res.status(200).json({ message: "Appointment deleted successfully" });
    } catch (err) {
      return res.status(500).json({ error: "Server error" });
    }
  } else {
    return res.status(400).json({ error: "Invalid action" });
  }
});

module.exports = router;
