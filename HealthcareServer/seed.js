const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
 
const User = require("./models/User");
const Doctor = require("./models/Doctor");
 
// ======================
// SEED DATA — EDIT AS NEEDED
// ======================
 
const adminData = {
  firstName: "Super",
  lastName: "Admin",
  email: "admin@healthcare.com",
  password: "Admin@123",
  phone: "9999999999",
  addressLine1: "123 Admin Street",
  city: "Delhi",
  state: "Delhi",
  pincode: "110001",
  DOB: new Date("1990-01-01"),
  bloodGroup: "O+",
  gender: "male",
  role: "admin",
};
 
// Each doctor gets a User account (for login) + a Doctor record (for availability/department)
const doctorsData = [
  {
    firstName: "Anil",
    lastName: "Sharma",
    email: "anil.sharma@healthcare.com",
    password: "Doctor@123",
    phone: "9111111111",
    department: "Cardiology",
    availability: [
      { day: "Monday",    startTime: "09:00", endTime: "13:00" },
      { day: "Wednesday", startTime: "09:00", endTime: "13:00" },
      { day: "Friday",    startTime: "09:00", endTime: "13:00" },
    ],
  },
  {
    firstName: "Priya",
    lastName: "Mehta",
    email: "priya.mehta@healthcare.com",
    password: "Doctor@123",
    phone: "9222222222",
    department: "Dermatology",
    availability: [
      { day: "Tuesday",  startTime: "10:00", endTime: "14:00" },
      { day: "Thursday", startTime: "10:00", endTime: "14:00" },
    ],
  },
  {
    firstName: "Rahul",
    lastName: "Verma",
    email: "rahul.verma@healthcare.com",
    password: "Doctor@123",
    phone: "9333333333",
    department: "Neurology",
    availability: [
      { day: "Monday",    startTime: "14:00", endTime: "18:00" },
      { day: "Wednesday", startTime: "14:00", endTime: "18:00" },
      { day: "Friday",    startTime: "14:00", endTime: "18:00" },
    ],
  },
  {
    firstName: "Sunita",
    lastName: "Rao",
    email: "sunita.rao@healthcare.com",
    password: "Doctor@123",
    phone: "9444444444",
    department: "Gynecology",
    availability: [
      { day: "Tuesday",  startTime: "09:00", endTime: "13:00" },
      { day: "Thursday", startTime: "09:00", endTime: "13:00" },
      { day: "Saturday", startTime: "09:00", endTime: "12:00" },
    ],
  },
  {
    firstName: "Vikram",
    lastName: "Singh",
    email: "vikram.singh@healthcare.com",
    password: "Doctor@123",
    phone: "9555555555",
    department: "Orthopedics",
    availability: [
      { day: "Monday",   startTime: "10:00", endTime: "14:00" },
      { day: "Friday",   startTime: "10:00", endTime: "14:00" },
    ],
  },
];
 
// ======================
// SEED FUNCTION
// ======================
const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
 
    // ── ADMIN ──────────────────────────────────────
    const existingAdmin = await User.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log("Admin already exists — skipping");
    } else {
      const hashed = await bcrypt.hash(adminData.password, 10);
      await User.create({ ...adminData, password: hashed });
      console.log(`Admin created → ${adminData.email} / ${adminData.password}`);
    }
 
    // ── DOCTORS ────────────────────────────────────
    for (const doc of doctorsData) {
      const existingUser = await User.findOne({ email: doc.email });
 
      if (existingUser) {
        console.log(`Doctor ${doc.email} already exists — skipping`);
        continue;
      }
 
      const hashed = await bcrypt.hash(doc.password, 10);
 
      // 1. Create User account (for login)
      const userDoc = await User.create({
        firstName: doc.firstName,
        lastName:  doc.lastName,
        email:     doc.email,
        password:  hashed,
        phone:     doc.phone,
        addressLine1: "Hospital Campus",
        city:      "Delhi",
        state:     "Delhi",
        pincode:   "110001",
        DOB:       new Date("1985-06-15"),
        bloodGroup: "B+",
        gender:    "male",
        role:      "doctor",
      });
 
      // 2. Create Doctor record (for availability & appointments)
      const existingDoctor = await Doctor.findOne({ email: doc.email });
      if (!existingDoctor) {
        await Doctor.create({
          name:         `Dr. ${doc.firstName} ${doc.lastName}`,
          email:        doc.email,
          department:   doc.department,
          availability: doc.availability,
        });
      }
 
      console.log(`Doctor created → ${doc.email} / ${doc.password}  (${doc.department})`);
    }
 
    console.log("\nSeeding complete!");
    console.log("──────────────────────────────────────");
    console.log("Admin login:");
    console.log(`  Email:    ${adminData.email}`);
    console.log(`  Password: ${adminData.password}`);
    console.log("\nDoctor login (all share same password):");
    doctorsData.forEach(d => console.log(`  ${d.email}  →  ${d.department}`));
    console.log(`  Password: ${doctorsData[0].password}`);
    console.log("──────────────────────────────────────");
 
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err.message);
    process.exit(1);
  }
};
 
seed();