import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaBars, FaCalendarCheck } from "react-icons/fa";
import { API } from "../utils/api";
 
const STATUS_COLORS = {
  pending:   "bg-yellow-100 text-yellow-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};
 
const DoctorDashboard = () => {
  const { user, role, token, logout } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
 
  useEffect(() => {
    if (!token) return;
    const fetch_ = async () => {
      try {
        const res = await fetch(`${API}/admin/appointments`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setAppointments(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch_();
  }, [token]);
 
  if (!user) return <Navigate to="/login" />;
  if (role !== "doctor") return <Navigate to="/" />;
 
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
 
  const handleStatusChange = async (id, status) => {
    try {
      await fetch(`${API}/admin/appointments/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
    } catch (err) {
      console.error(err);
    }
  };
 
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* SIDEBAR */}
      <div
        className={`${
          collapsed ? "w-16" : "w-56"
        } bg-gradient-to-b from-teal-600 to-teal-900 text-white flex flex-col transition-all duration-200`}
      >
        <div className="p-4 flex items-center justify-between border-b border-teal-500">
          {!collapsed && <span className="font-bold text-lg">Doctor</span>}
          <button onClick={() => setCollapsed(!collapsed)} className="text-white">
            <FaBars />
          </button>
        </div>
 
        <nav className="flex-1 py-4">
          <div className="flex items-center gap-3 px-4 py-3 bg-white text-teal-700 font-semibold text-sm">
            <FaCalendarCheck />
            {!collapsed && <span>Appointments</span>}
          </div>
        </nav>
 
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-red-600 border-t border-teal-500"
        >
          <FaSignOutAlt />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
 
      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white shadow px-6 py-3 flex justify-between items-center">
          <h1 className="text-lg font-semibold text-gray-700">Appointments</h1>
          <span className="text-sm text-gray-500">
            Dr. {user.firstName} {user.lastName}
          </span>
        </div>
 
        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-xl shadow overflow-hidden">
            {loading ? (
              <div className="text-center py-10 text-gray-400">Loading...</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3 text-left">Patient</th>
                    <th className="px-4 py-3 text-left">Department</th>
                    <th className="px-4 py-3 text-left">Date/Time</th>
                    <th className="px-4 py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-gray-400">
                        No appointments found
                      </td>
                    </tr>
                  ) : (
                    appointments.map((a) => (
                      <tr key={a.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3">{a.patientName}</td>
                        <td className="px-4 py-3">{a.department}</td>
                        <td className="px-4 py-3">{a.dateTime}</td>
                        <td className="px-4 py-3">
                          <select
                            value={a.status}
                            onChange={(e) => handleStatusChange(a.id, e.target.value)}
                            className={`border rounded px-2 py-1 text-xs ${
                              STATUS_COLORS[a.status] || ""
                            }`}
                          >
                            {["pending", "completed", "cancelled"].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default DoctorDashboard;