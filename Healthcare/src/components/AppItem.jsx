import React from 'react';

const AppItem = ({ patientName, doctorName, dateTime, status, onEdit, onDelete, showActions = true,}) => {
  
  return (
    <div className="flex items-center px-4 py-3 border-b text-sm text-gray-700 bg-white hover:bg-gray-50">
      <div className="flex-1 truncate">{patientName}</div>
      <div className="flex-1 truncate">{doctorName}</div>
      <div className="flex-1 truncate">{dateTime}</div>
      <div className="flex-1 truncate">
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            status === 'Confirmed'
              ? 'bg-green-100 text-green-800'
              : status === 'Cancelled'
              ? 'bg-red-100 text-red-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {status}
        </span>
      </div>
      {showActions && (
        <div className="flex gap-2 w-28 justify-end">
          <button onClick={onEdit} className="text-blue-600 hover:underline text-xs">
            Edit
          </button>
          <button onClick={onDelete} className="text-red-600 hover:underline text-xs">
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default AppItem;
