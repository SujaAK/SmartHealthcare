import React, { useState } from "react";
import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import {
  FaCalendarAlt,
  FaHistory,
  FaHome,
  FaBars,
  FaTint,
  FaCommentAlt,
  FaUserEdit,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import Userprofile from "./Userprofile";
import BookAppointment from "./BookAppointment";
import ManageAppointment from "./ManageAppointment";
import PastRecord from "./PastRecord";
import BloodDonationPortal from "./BloodDonationPortal";
import FeedbackPortal from "./FeedbackPortal";
import EditProfile from "./EditProfile";
 
const NavSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [selected, setSelected] = useState("dashboard");
  const { user } = useAuth();
 
  const menuItems = [
    { key: "dashboard", label: "My Profile",      icon: <FaHome /> },
    { key: "book",      label: "Book Appointment", icon: <FaCalendarAlt /> },
    { key: "manage",    label: "My Appointments",  icon: <FaCalendarAlt /> },
    { key: "past",      label: "Past Records",     icon: <FaHistory /> },
    { key: "blood",     label: "Blood Donation",   icon: <FaTint /> },
    { key: "feedback",  label: "Feedback",         icon: <FaCommentAlt /> },
    { key: "settings",  label: "Edit Profile",     icon: <FaUserEdit /> },
  ];
 
  const renderContent = () => {
    switch (selected) {
      case "dashboard": return <Userprofile />;
      case "book":      return <BookAppointment />;
      case "manage":    return <ManageAppointment />;
      case "past":      return <PastRecord />;
      case "blood":     return <BloodDonationPortal />;
      case "feedback":  return <FeedbackPortal />;
      case "settings":  return <EditProfile />;
      default:          return <Userprofile />;
    }
  };
 
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        collapsed={collapsed}
        className="h-full shadow-lg border-r bg-gradient-to-b from-blue-500 to-cyan-400 text-white"
      >
        <div className="p-4 text-center font-bold text-lg tracking-wide">
          {collapsed ? "🩺" : "HealthCare"}
        </div>
 
        <Menu>
          {menuItems.map((item) => (
            <MenuItem
              key={item.key}
              icon={item.icon}
              onClick={() => setSelected(item.key)}
              className={`mx-2 rounded-lg my-1 transition-all duration-200 ${
                selected === item.key
                  ? "bg-white text-blue-600 font-semibold shadow"
                  : "hover:bg-white/20"
              }`}
            >
              {item.label}
            </MenuItem>
          ))}
        </Menu>
      </Sidebar>
 
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-between bg-white shadow px-4 py-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-700 text-xl"
          >
            <FaBars />
          </button>
          <h1 className="text-lg font-semibold capitalize">
            {menuItems.find((m) => m.key === selected)?.label || "Dashboard"}
          </h1>
          <span className="text-sm text-gray-500">
            {user?.firstName} {user?.lastName}
          </span>
        </div>
 
        <div className="p-6 overflow-y-auto flex-1">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
 
export default NavSidebar;