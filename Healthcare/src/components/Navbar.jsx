import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
 
const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, role, logout } = useAuth();
 
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
 
  const publicNav = [
    { name: "Home",      path: "/" },
    { name: "Doctors",   path: "/doctors" },
    { name: "Emergency", path: "/emergency" },
  ];
 
  // Patient goes to portal for everything — no extra links on main navbar
  const patientNav = [
    { name: "My Portal", path: "/patient-portal" },
  ];
 
  const adminNav = [
    { name: "Dashboard", path: "/admin-dashboard" },
  ];
 
  const doctorNav = [
    { name: "Dashboard", path: "/doctor-dashboard" },
  ];
 
  const getNavItems = () => {
    if (!user) return publicNav;
    if (role === "admin")   return [...publicNav, ...adminNav];
    if (role === "doctor")  return [...publicNav, ...doctorNav];
    return [...publicNav, ...patientNav];
  };
 
  const navItems = getNavItems();
 
  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white px-6 py-4 shadow-md">
      <div className="flex justify-between items-center">
 
        <div className="text-2xl font-bold tracking-wide text-cyan-300">
          HealthCare
        </div>
 
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map(({ name, path }) => {
            const isActive = location.pathname === path;
            return (
              <li key={name}>
                <Link
                  to={path}
                  className={`px-3 py-1 rounded-full transition duration-200 ${
                    isActive
                      ? "bg-cyan-500 text-white"
                      : "hover:bg-gray-700 text-gray-200"
                  }`}
                >
                  {name}
                </Link>
              </li>
            );
          })}
 
          {!user ? (
            <>
              <li>
                <Link to="/new-register" className="px-3 py-1 hover:bg-gray-700 rounded-full">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/login" className="px-3 py-1 hover:bg-gray-700 rounded-full">
                  Login
                </Link>
              </li>
            </>
          ) : (
            <li>
              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 rounded-full"
              >
                Logout
              </button>
            </li>
          )}
        </ul>
 
        <div className="md:hidden text-gray-300">☰</div>
      </div>
    </nav>
  );
};
 
export default Navbar;