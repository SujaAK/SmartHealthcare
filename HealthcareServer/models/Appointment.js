const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  },
  department: String,  
  date: Date,
  time: String,
  status: {
    type: String,
    default: 'Confirmed'
  }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);