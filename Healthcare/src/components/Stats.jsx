import React from 'react'

const Stats = () => {
  return (
    <div>
        <section className="bg-gray-100 py-10">
        <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-2xl font-semibold mb-6">Our Impact So Far</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-3xl font-bold text-blue-600">1,200+</h3>
                <p className="text-gray-700 mt-2">Appointments Served</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-3xl font-bold text-green-600">850+</h3>
                <p className="text-gray-700 mt-2">Registered Patients</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-3xl font-bold text-purple-600">45+</h3>
                <p className="text-gray-700 mt-2">Doctors</p>
            </div>
            </div>
        </div>
        </section>
    </div>
  )
}

export default Stats
