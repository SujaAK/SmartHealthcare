import React, { useState, useEffect } from 'react';
import { API } from '../utils/api';

const BookAppointment = () => {
  const [departments] = useState([
    'Cardiology',
    'Dermatology',
    'Neurology',
    'Orthopedics',
    'Gynecology',
    'ENT',
    'General Medicine'
  ]);

  const [department, setDepartment] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const [availableDoctor, setAvailableDoctor] = useState(null);
  const [message, setMessage] = useState('');

  // =========================
  // CHECK DOCTOR AVAILABILITY
  // =========================
  useEffect(() => {
    const checkAvailability = async () => {
      if (!department || !date || !time) {
        setAvailableDoctor(null);
        setMessage('');
        return;
      }

      try {
        const res = await fetch(`${API}/doctors`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });

        const doctors = await res.json();

        const selectedDay = new Date(date).toLocaleString('en-US', {
          weekday: 'long'
        });

        const match = doctors.find(doc =>
          doc.department === department &&
          doc.availability?.some(slot =>
            slot.day === selectedDay &&
            time >= slot.startTime &&
            time <= slot.endTime
          )
        );

        if (match) {
          setAvailableDoctor(match);
          setMessage('');
        } else {
          setAvailableDoctor(null);
          setMessage('No doctor available for selected slot.');
        }

      } catch (err) {
        console.error(err);
        setMessage('Error checking availability');
      }
    };

    checkAvailability();
  }, [department, date, time]);

  // =========================
  // BOOK APPOINTMENT
  // =========================
  const handleBooking = async () => {
    try {
      const res = await fetch(`${API}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          department,
          date,
          time
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || 'Booking failed');
        return;
      }

      alert('Appointment Booked Successfully');

      setDepartment('');
      setDate('');
      setTime('');
      setAvailableDoctor(null);
      setMessage('');

    } catch (err) {
      console.error(err);
      setMessage('Server error while booking');
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="bg-blue-50 h-[80vh] p-6 overflow-y-auto">

      <h1 className="text-3xl font-bold text-center mb-6 text-blue-800">
        Book an Appointment
      </h1>

      <div className="max-w-xl mx-auto bg-white rounded-lg shadow-md p-6 space-y-4">

        {/* Department */}
        <div>
          <label className="block font-medium">Department</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block font-medium">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block font-medium">Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Doctor Info */}
        {availableDoctor && (
          <div className="bg-green-100 p-3 rounded text-green-800">
            <p><strong>Doctor:</strong> {availableDoctor.name}</p>
            <p><strong>Email:</strong> {availableDoctor.email}</p>
          </div>
        )}

        {/* Message */}
        {message && (
          <p className="text-red-600 text-sm">{message}</p>
        )}

        {/* Button */}
        <button
          onClick={handleBooking}
          disabled={!availableDoctor}
          className={`w-full py-2 rounded text-white font-semibold ${
            availableDoctor
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          Book Appointment
        </button>

      </div>
    </div>
  );
};

export default BookAppointment;