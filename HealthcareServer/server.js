const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
 
const app = express();
const port = process.env.PORT || 5000;
 
// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());
 
// ======================
// ROUTES
// ======================
app.use("/api", require("./routes/loginRoutes"));
app.use("/api/newRegister", require("./routes/userRoutes"));
app.use("/api/profile", require("./routes/profile"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/appointments", require("./routes/manageAppointment"));
app.use("/api/feedback", require("./routes/FeedBackRoutes"));
app.use("/api/blood", require("./routes/BloodRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
 
// ======================
// DATABASE
// ======================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));
 
// ======================
// HEALTH CHECK
// ======================
app.get("/", (req, res) => {
  res.send("Healthcare API Running...");
});
 
// ======================
// START
// ======================
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});