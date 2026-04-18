const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: String,
  email: String,
  department: String,   
  availability: [
    {
      day: String,
      startTime: String,
      endTime: String
    }
  ]
});

module.exports = mongoose.model('Doctor', doctorSchema);
