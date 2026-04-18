const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName:  { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  phone:     { type: String, required: true },
  addressLine1: { type: String, required: true },
  addressLine2: { type: String },
  city:      { type: String, required: true },
  state:     { type: String, required: true },
  pincode:   { type: String, required: true },
  DOB:      { type: Date, required: true },
  bloodGroup:{ type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], required: true },
  gender:   { type: String, enum: ['male', 'female', 'other'], required: true },
  password: { type: String, required: true },

  role: {
    type: String,
    enum: ['patient', 'doctor', 'admin'],
    default: 'patient'
  }
});

module.exports = mongoose.model('User', userSchema);