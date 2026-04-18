import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Emergency = () => {
  return (
    <div className="min-h-screen bg-red-100 flex flex-col">
      <Navbar />

      <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-5xl font-bold text-red-700 mb-6">Emergency Help</h1>

        <p className="text-lg mb-6 text-gray-700">
          In case of emergency, contact immediately:
        </p>

        <div className="bg-white p-6 rounded shadow-md space-y-4">
          <p className="text-xl font-semibold">🚑 Ambulance: 102</p>
          <p className="text-xl font-semibold">🚓 Police: 100</p>
          <p className="text-xl font-semibold">🚒 Fire: 101</p>
          <p className="text-xl font-semibold">📞 Health Helpline: 1075</p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Emergency;