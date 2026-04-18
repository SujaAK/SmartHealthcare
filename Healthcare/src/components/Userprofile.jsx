import React, { useEffect, useState } from 'react';
import { api } from '../utils/api';

import {
  FaEnvelope,
  FaPhone,
  FaBirthdayCake,
  FaVenusMars,
  FaTint,
  FaMapMarkerAlt
} from 'react-icons/fa';

const Userprofile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setError('');

        // ✅ CLEAN API CALL (NO FETCH, NO LOCALSTORAGE)
        const data = await api.get('/profile');

        setUser(data);

      } catch (err) {
        setError(err.message || "Failed to load profile");
        console.error("Profile error:", err);
      }
    };

    fetchProfile();
  }, []);

  // LOADING STATE
  if (!user && !error) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500 text-lg">
        Loading profile...
      </div>
    );
  }

  // ERROR STATE
  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-blue-600 text-white p-6 flex items-center gap-4">

          <div className="w-16 h-16 rounded-full bg-white text-blue-600 flex items-center justify-center text-2xl font-bold">
            {user?.firstName?.charAt(0)}
          </div>

          <div>
            <h2 className="text-2xl font-semibold">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-sm opacity-90">Patient Profile</p>
          </div>

        </div>

        {/* BODY */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="flex items-center gap-3">
            <FaEnvelope className="text-blue-500" />
            <span><strong>Email:</strong> {user.email}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaPhone className="text-green-500" />
            <span><strong>Phone:</strong> {user.phone}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaBirthdayCake className="text-pink-500" />
            <span>
              <strong>DOB:</strong>{" "}
              {user.DOB ? new Date(user.DOB).toLocaleDateString() : "N/A"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <FaVenusMars className="text-purple-500" />
            <span><strong>Gender:</strong> {user.gender}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaTint className="text-red-500" />
            <span><strong>Blood Group:</strong> {user.bloodGroup}</span>
          </div>

          <div className="flex items-start gap-3 md:col-span-2">
            <FaMapMarkerAlt className="text-gray-600 mt-1" />
            <span>
              <strong>Address:</strong><br />
              {user.addressLine1}, {user.addressLine2}, <br />
              {user.city}, {user.state} - {user.pincode}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Userprofile;