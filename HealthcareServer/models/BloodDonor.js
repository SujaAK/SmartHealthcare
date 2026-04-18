const mongoose = require('mongoose');

const bloodDonorSchema = new mongoose.Schema({
  name: String,
  bloodGroup: String,
  phone: String,
  city: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BloodDonor', bloodDonorSchema);