import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
 
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Doctors from "./pages/Doctors";
import Emergency from "./pages/Emergency";
import Appointment from "./pages/Appointment";
import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
 
import ProtectedRoute from "./components/ProtectedRoute";
 
function App() {
  return (
    <Router>
      <Routes>
 
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/new-register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/emergency" element={<Emergency />} />
 
        {/* PATIENT */}
        <Route
          path="/patient-portal"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <Appointment />
            </ProtectedRoute>
          }
        />
 
 
        {/* ADMIN */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
 
        {/* DOCTOR */}
        <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
 
      </Routes>
    </Router>
  );
}
 
export default App;
 