import React, { useState, useEffect, useRef } from "react";
import { FaCog, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
 
const DashboardNav = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
 
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
 
  return (
    <div className="flex justify-between items-center bg-gradient-to-bl from-sky-200 via-green-100 to-cyan-100 p-3 shadow-md">
      <div className="font-bold text-cyan-950 text-2xl font-serif">HealthCare</div>
 
      <nav>
        <ul className="flex items-center gap-6 text-lg font-semibold font-serif">
          <li className="text-gray-700">
            Welcome, {user?.firstName || "User"}
          </li>
 
          <li className="relative" ref={menuRef}>
            <FaCog
              className="text-xl text-gray-700 hover:text-blue-500 cursor-pointer transition"
              onClick={() => setOpen(!open)}
            />
            {open && (
              <div className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-lg overflow-hidden border z-50">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-2 text-left hover:bg-red-100 text-red-600"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </div>
            )}
          </li>
        </ul>
      </nav>
    </div>
  );
};
 
export default DashboardNav;