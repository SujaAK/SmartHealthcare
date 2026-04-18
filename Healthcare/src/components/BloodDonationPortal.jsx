import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";
 
const BloodDonationPortal = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ bloodGroup: "", city: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError("");
 
    try {
      await api.post("/blood", {
        name: `${user.firstName} ${user.lastName}`,
        bloodGroup: form.bloodGroup,
        phone: user.phone || "",
        city: form.city,
      });
      setSuccess(true);
      setForm({ bloodGroup: "", city: "" });
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
 
    setLoading(false);
  };
 
  return (
    <div className="max-w-lg mx-auto py-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-red-700">Donate Blood ❤️</h1>
        <p className="text-gray-500 mt-1">One donation can save up to 3 lives.</p>
      </div>
 
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 space-y-5"
      >
        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">
            🎉 Registered successfully as a donor!
          </div>
        )}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>
        )}
 
        <p className="text-sm text-gray-500">
          Registering as: <strong>{user?.firstName} {user?.lastName}</strong>
        </p>
 
        <div>
          <label className="text-sm text-gray-600">Blood Group</label>
          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-red-300"
            required
          >
            <option value="">Select Blood Group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>
 
        <div>
          <label className="text-sm text-gray-600">City</label>
          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-red-300"
            required
          />
        </div>
 
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700 text-white"
          }`}
        >
          {loading ? "Registering..." : "Become a Donor"}
        </button>
      </form>
    </div>
  );
};
 
export default BloodDonationPortal;