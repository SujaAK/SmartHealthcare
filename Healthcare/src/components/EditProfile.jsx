import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";
 
const TABS = ["Edit Profile", "Change Password"];
 
const EditProfile = () => {
  const { user, login, token } = useAuth();
 
  const [activeTab, setActiveTab] = useState("Edit Profile");
 
  // ── Profile form state ──────────────────────────
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState("");
  const [profileError, setProfileError] = useState("");
 
  // ── Password form state ─────────────────────────
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passLoading, setPassLoading] = useState(false);
  const [passSuccess, setPassSuccess] = useState("");
  const [passError, setPassError] = useState("");
 
  // Load existing profile data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await api.get("/profile");
        setProfile({
          firstName:    data.firstName    || "",
          lastName:     data.lastName     || "",
          phone:        data.phone        || "",
          addressLine1: data.addressLine1 || "",
          addressLine2: data.addressLine2 || "",
          city:         data.city         || "",
          state:        data.state        || "",
          pincode:      data.pincode      || "",
        });
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    };
    fetchProfile();
  }, []);
 
  // ── Handlers ────────────────────────────────────
  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };
 
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileSuccess("");
    setProfileError("");
 
    try {
      const result = await api.put("/profile", profile);
 
      // Update AuthContext so navbar name updates immediately
      login(
        {
          ...user,
          firstName: result.user.firstName,
          lastName:  result.user.lastName,
          phone:     result.user.phone,
        },
        token
      );
 
      setProfileSuccess("Profile updated successfully!");
    } catch (err) {
      setProfileError(err.message || "Failed to update profile");
    }
 
    setProfileLoading(false);
  };
 
  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };
 
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPassSuccess("");
    setPassError("");
 
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPassError("New passwords do not match");
      return;
    }
 
    if (passwords.newPassword.length < 6) {
      setPassError("Password must be at least 6 characters");
      return;
    }
 
    setPassLoading(true);
 
    try {
      const result = await api.put("/profile/change-password", {
        currentPassword: passwords.currentPassword,
        newPassword:     passwords.newPassword,
      });
 
      setPassSuccess(result.message || "Password changed successfully!");
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPassError(err.message || "Failed to change password");
    }
 
    setPassLoading(false);
  };
 
  // ── UI ───────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto py-6">
 
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Account Settings</h1>
 
      {/* TABS */}
      <div className="flex border-b mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 text-sm font-medium transition border-b-2 -mb-px ${
              activeTab === tab
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
 
      {/* ── EDIT PROFILE TAB ── */}
      {activeTab === "Edit Profile" && (
        <form
          onSubmit={handleProfileSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 space-y-4"
        >
          {profileSuccess && (
            <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">
              ✅ {profileSuccess}
            </div>
          )}
          {profileError && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              ❌ {profileError}
            </div>
          )}
 
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">First Name</label>
              <input
                name="firstName"
                value={profile.firstName}
                onChange={handleProfileChange}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Last Name</label>
              <input
                name="lastName"
                value={profile.lastName}
                onChange={handleProfileChange}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>
          </div>
 
          <div>
            <label className="text-sm text-gray-600">Phone</label>
            <input
              name="phone"
              value={profile.phone}
              onChange={handleProfileChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
              required
            />
          </div>
 
          <div>
            <label className="text-sm text-gray-600">Address Line 1</label>
            <input
              name="addressLine1"
              value={profile.addressLine1}
              onChange={handleProfileChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
              required
            />
          </div>
 
          <div>
            <label className="text-sm text-gray-600">Address Line 2</label>
            <input
              name="addressLine2"
              value={profile.addressLine2}
              onChange={handleProfileChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
            />
          </div>
 
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-gray-600">City</label>
              <input
                name="city"
                value={profile.city}
                onChange={handleProfileChange}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">State</label>
              <input
                name="state"
                value={profile.state}
                onChange={handleProfileChange}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Pincode</label>
              <input
                name="pincode"
                value={profile.pincode}
                onChange={handleProfileChange}
                className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>
          </div>
 
          <button
            type="submit"
            disabled={profileLoading}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              profileLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {profileLoading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}
 
      {/* ── CHANGE PASSWORD TAB ── */}
      {activeTab === "Change Password" && (
        <form
          onSubmit={handlePasswordSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 space-y-4"
        >
          {passSuccess && (
            <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">
              ✅ {passSuccess}
            </div>
          )}
          {passError && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              ❌ {passError}
            </div>
          )}
 
          <div>
            <label className="text-sm text-gray-600">Current Password</label>
            <input
              type="password"
              name="currentPassword"
              value={passwords.currentPassword}
              onChange={handlePasswordChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
              required
              placeholder="••••••••"
            />
          </div>
 
          <div>
            <label className="text-sm text-gray-600">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
              required
              placeholder="Min. 6 characters"
            />
          </div>
 
          <div>
            <label className="text-sm text-gray-600">Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-300"
              required
              placeholder="••••••••"
            />
          </div>
 
          <button
            type="submit"
            disabled={passLoading}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              passLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {passLoading ? "Updating..." : "Change Password"}
          </button>
        </form>
      )}
    </div>
  );
};
 
export default EditProfile;