import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";
 
const FeedbackPortal = () => {
  const { user } = useAuth();
  const [feedback, setFeedback] = useState({ message: "", rating: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
 
  const handleChange = (e) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.rating) {
      setError("Please select a rating");
      return;
    }
    setLoading(true);
    setSuccess(false);
    setError("");
 
    try {
      await api.post("/feedback", {
        name: `${user.firstName} ${user.lastName}`,
        message: feedback.message,
        rating: feedback.rating,
      });
      setSuccess(true);
      setFeedback({ message: "", rating: "" });
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
 
    setLoading(false);
  };
 
  return (
    <div className="max-w-lg mx-auto py-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-blue-700">Your Feedback 💬</h1>
        <p className="text-gray-500 mt-1">Help us improve your experience</p>
      </div>
 
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 space-y-5"
      >
        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">
            🎉 Thank you for your feedback!
          </div>
        )}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>
        )}
 
        <div>
          <label className="text-sm text-gray-600">Your Feedback</label>
          <textarea
            name="message"
            value={feedback.message}
            onChange={handleChange}
            rows="4"
            className="w-full mt-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-300 resize-none"
            required
          />
        </div>
 
        <div>
          <label className="text-sm text-gray-600">Rating</label>
          <div className="flex gap-2 mt-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setFeedback({ ...feedback, rating: num })}
                className={`flex-1 py-2 rounded-lg border transition ${
                  feedback.rating === num
                    ? "bg-blue-600 text-white border-blue-600"
                    : "hover:bg-blue-50"
                }`}
              >
                {"⭐".repeat(num)}
              </button>
            ))}
          </div>
        </div>
 
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};
 
export default FeedbackPortal;