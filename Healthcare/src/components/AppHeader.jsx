import React from 'react'

const AppHeader = () => {
  return (
    <div className="flex items-center px-4 py-2 bg-gray-100 text-xs font-semibold text-gray-600 uppercase">
        <div className="flex-1">Patient</div>
        <div className="flex-1">Doctor</div>
        <div className="flex-1">Date / Time</div>
        <div className="flex-1">Status</div>
        <div className="w-28 text-right">Actions</div>
    </div>
    );
}

export default AppHeader
