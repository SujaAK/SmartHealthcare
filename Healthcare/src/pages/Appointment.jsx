import React from 'react';
import DashboardNav from '../components/DashboardNav';
import Footer from '../components/Footer';
import NavSidebar from '../components/NavSidebar';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Appointment = () => {
  const { user, role } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (role !== "patient") {
    return <Navigate to="/" />;
  }

  return (
    <div>
      <DashboardNav />
      <NavSidebar />

      <div className="p-6">
        <h1 className="text-2xl font-bold">Patient Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Manage your appointments, bookings, and medical records here.
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Appointment;