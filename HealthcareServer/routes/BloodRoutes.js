const express = require('express');
const router = express.Router();
const BloodDonor = require('../models/BloodDonor');

// POST: Register donor
router.post('/', async (req, res) => {
  try {
    const donor = new BloodDonor(req.body);
    await donor.save();
    res.status(201).json({ message: "Donor registered" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: All donors (optional)
router.get('/', async (req, res) => {
  const donors = await BloodDonor.find();
  res.json(donors);
});

module.exports = router;