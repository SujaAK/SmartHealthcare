import React, { useEffect, useState } from 'react';
import { API } from '../utils/api';
import AppList from './AppList';

const PastRecord = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchPastAppointments = async () => {
      try {
        const res = await fetch(`${API}/manageAppointments?type=past`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        const data = await res.json();
        setAppointments(data);

      } catch (err) {
        console.error("Error fetching past appointments:", err);
      }
    };

    fetchPastAppointments();
  }, []);

  return (
    <div>
      <h2 className="text-2xl mb-4">Past Appointments</h2>
      <AppList appointments={appointments} showActions={false} />
    </div>
  );
};

export default PastRecord;