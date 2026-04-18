import React from 'react'

const Docards = ({ name, email, department, availability }) => {
  return (
    <div className="bg-white text-gray-800 p-6 rounded-xl shadow-xl w-80 m-6 transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
      <h2 className="text-2xl font-semibold mb-3 text-blue-900">{name}</h2>

      <p className="text-sm">
        <span className="font-semibold text-gray-700">Email:</span> {email}
      </p>

      <p className="text-sm">
        <span className="font-semibold text-gray-700">Department:</span> {department}
      </p>

      <div className="text-sm mt-2">
        <span className="font-semibold text-gray-700">Availability:</span>
        <ul className="mt-1 ml-4 list-disc">
          {availability && availability.length > 0 ? (
            availability.map((slot, index) => (
              <li key={index}>
                {slot.day}: {slot.startTime} - {slot.endTime}
              </li>
            ))
          ) : (
            <li>No availability listed</li>
          )}
        </ul>
      </div>
    </div>
  )
}

export default Docards