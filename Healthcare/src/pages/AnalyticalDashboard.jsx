import React, { useEffect, useState } from "react";
import {
  PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { API } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
 
const COLORS = ["#4ade80", "#facc15", "#ef4444", "#60a5fa"];
 
const AnalyticsDashboard = () => {
  const { user, role, token } = useAuth();
 
  // ALL HOOKS MUST BE BEFORE ANY EARLY RETURNS
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    if (!token || role !== "admin") return;
 
    const fetchAnalytics = async () => {
      try {
        const res = await fetch(`${API}/admin/analytics`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const result = await res.json();
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
 
    fetchAnalytics();
  }, [token, role]);
 
  // EARLY RETURNS AFTER ALL HOOKS
  if (!user) return <Navigate to="/login" />;
  if (role !== "admin") return <Navigate to="/" />;
  if (loading) return <div className="p-6 text-gray-500">Loading analytics...</div>;
  if (!data) return <div className="p-6 text-gray-500">No data found.</div>;
 
  const appointmentData = [
    { name: "Completed", value: data.appointments.completed },
    { name: "Pending", value: data.appointments.pending },
    { name: "Cancelled", value: data.appointments.cancelled },
  ];
 
  const feedbackData = Object.keys(data.feedback.distribution).map((key) => ({
    rating: `${key}★`,
    count: data.feedback.distribution[key],
  }));
 
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Admin Analytics Dashboard</h1>
 
      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-gray-500 text-sm">Total Appointments</h2>
          <p className="text-3xl font-bold text-blue-600">{data.appointments.total}</p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-gray-500 text-sm">Blood Donors</h2>
          <p className="text-3xl font-bold text-red-500">{data.bloodDonors.total}</p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-gray-500 text-sm">Avg Feedback</h2>
          <p className="text-3xl font-bold text-yellow-500">⭐ {data.feedback.averageRating}</p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-gray-500 text-sm">Total Patients</h2>
          <p className="text-3xl font-bold text-green-600">{data.users?.totalPatients ?? "—"}</p>
        </div>
      </div>
 
      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-4 text-gray-700">Appointment Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={appointmentData} dataKey="value" nameKey="name" outerRadius={100}>
                {appointmentData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
 
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-4 text-gray-700">Feedback Ratings</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={feedbackData}>
              <XAxis dataKey="rating" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
 
      {/* BLOOD GROUP TABLE */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-4 text-gray-700">Blood Donors by Group</h2>
        <div className="flex flex-wrap gap-3">
          {Object.entries(data.bloodDonors.byGroup).map(([group, count]) => (
            <div key={group} className="bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-center">
              <p className="text-xl font-bold text-red-700">{group}</p>
              <p className="text-sm text-gray-600">{count} donor{count !== 1 ? "s" : ""}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
 
export default AnalyticsDashboard;
 