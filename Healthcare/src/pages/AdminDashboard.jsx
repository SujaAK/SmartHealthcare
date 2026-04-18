import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import { FaChartBar, FaCalendarAlt, FaSignOutAlt, FaBars } from "react-icons/fa";
import AnalyticsDashboard from "./AnalyticalDashboard";
import AdminAppointments from "../components/AdminAppointments";
 
const AdminDashboard = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("analytics");
  const [collapsed, setCollapsed] = useState(false);
 
  if (!user) return <Navigate to="/login" />;
  if (role !== "admin") return <Navigate to="/" />;
 
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
 
  const menuItems = [
    { key: "analytics", label: "Analytics", icon: <FaChartBar /> },
    { key: "appointments", label: "Appointments", icon: <FaCalendarAlt /> },
  ];
 
  const renderContent = () => {
    switch (selected) {
      case "analytics":    return <AnalyticsDashboard />;
      case "appointments": return <AdminAppointments />;
      default:             return <AnalyticsDashboard />;
    }
  };
 
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* SIDEBAR */}
      <div
        className={`${
          collapsed ? "w-16" : "w-56"
        } bg-gradient-to-b from-blue-700 to-blue-900 text-white flex flex-col transition-all duration-200`}
      >
        <div className="p-4 flex items-center justify-between border-b border-blue-600">
          {!collapsed && <span className="font-bold text-lg">Admin</span>}
          <button onClick={() => setCollapsed(!collapsed)} className="text-white">
            <FaBars />
          </button>
        </div>
 
        <nav className="flex-1 py-4">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setSelected(item.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition ${
                selected === item.key
                  ? "bg-white text-blue-700 font-semibold"
                  : "hover:bg-blue-600"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>
 
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-red-600 border-t border-blue-600"
        >
          <FaSignOutAlt />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
 
      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white shadow px-6 py-3 flex justify-between items-center">
          <h1 className="text-lg font-semibold capitalize text-gray-700">
            {selected}
          </h1>
          <span className="text-sm text-gray-500">
            Admin: {user.firstName} {user.lastName}
          </span>
        </div>
        <div className="flex-1 overflow-y-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
 
export default AdminDashboard;