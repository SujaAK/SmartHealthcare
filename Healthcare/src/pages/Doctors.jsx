import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Docards from "../components/Docards";
import { api } from "../utils/api";
 
const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await api.get("/doctors");
        setDoctors(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Failed to load doctors. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
 
    fetchDoctors();
  }, []);
 
  return (
    <div className="bg-blue-50 min-h-screen flex flex-col">
      <Navbar />
 
      <div className="py-10 px-4 flex-grow">
        <h1 className="text-center font-bold text-5xl mb-2 text-blue-900">
          Our Doctors
        </h1>
        <p className="text-center text-gray-500 mb-10">
          Meet our experienced team of healthcare professionals
        </p>
 
        {loading && (
          <p className="text-center text-gray-400 text-lg">Loading doctors...</p>
        )}
 
        {error && (
          <p className="text-center text-red-500 mb-4">{error}</p>
        )}
 
        {!loading && !error && doctors.length === 0 && (
          <p className="text-center text-gray-400 text-lg">
            No doctors found.
          </p>
        )}
 
        <div className="flex flex-wrap justify-center">
          {doctors.map((doc) => (
            <Docards
              key={doc._id}
              name={doc.name}
              email={doc.email}
              department={doc.department}
              availability={doc.availability}
            />
          ))}
        </div>
      </div>
 
      <Footer />
    </div>
  );
};
 
export default Doctors;