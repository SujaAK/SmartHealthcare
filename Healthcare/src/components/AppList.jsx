import React from 'react';
import AppHeader from './AppHeader';
import AppItem from './AppItem';

const AppList = ({ appointments, onEdit, onDelete, showActions }) => {
  return (
    <div className="rounded border border-gray-200 overflow-hidden shadow-sm">
      <AppHeader />
      {appointments.length === 0 ? (
        <div className="text-center py-6 text-gray-500 text-sm">
          No appointments found.
        </div>
      ) : (
        appointments.map((appointment) => {
          const id = appointment.id;

          return (
            <AppItem
              key={id}
              patientName={appointment.patientName}
              doctorName={appointment.doctorName}
              dateTime={appointment.dateTime}
              status={appointment.status}
              onEdit={() => onEdit(id)}
              onDelete={() => onDelete(id)}
              showActions={showActions}
            />
          );
        })
      )}
    </div>
  );
};

export default AppList;
