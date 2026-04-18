import React, { useEffect, useState } from "react";
import { API } from "../utils/api";
import AppList from "./AppList";
import { FaCalendarCheck } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
 
const ManageAppointment = () => {
  const { user, role, token } = useAuth();
 
  // ALL HOOKS BEFORE EARLY RETURNS
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    if (!token) return;
 
    const fetchAppointments = async () => {
      try {
        const res = await fetch(`${API}/appointments?type=active`, {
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
 
    fetchAppointments();
  }, [token]);
 
  // EARLY RETURNS AFTER HOOKS
  if (!user) return <Navigate to="/login" />;
  if (role !== "patient") return <Navigate to="/" />;
 
  const handleDelete = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    try {
      const res = await fetch(`${API}/appointments/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setAppointments((prev) => prev.filter((a) => a.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };
 
  return (
    <div className="min-h-[80vh] bg-gray-100 p-4 md:p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
            <FaCalendarCheck size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">My Appointments</h2>
            <p className="text-gray-500 text-sm">Your upcoming appointments</p>
          </div>
        </div>
 
        {loading ? (
          <div className="text-center text-gray-500 py-10">Loading...</div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-10 text-gray-500">No appointments found</div>
        ) : (
          <AppList
            appointments={appointments}
            showActions={true}
            onDelete={handleDelete}
            onEdit={() => {}}
          />
        )}
      </div>
    </div>
  );
};
 
export default ManageAppointment;
 