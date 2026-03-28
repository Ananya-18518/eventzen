import React from "react";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();

   const user = JSON.parse(localStorage.getItem("user"));
  const handleLogout = () => {
  localStorage.removeItem("user");
  alert("Logged out successfully ✅");
  navigate("/");
};

  return (
    
    <div className="min-h-screen pt-24 bg-lavender px-10">
      <h1 className="text-4xl font-bold text-purple-800 mb-10">
        User Dashboard 💜
      </h1>

     

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  {/* View Events */}
  <div
    onClick={() => navigate("/events")}
    className="bg-white/80 p-8 rounded-2xl shadow-md cursor-pointer hover:shadow-xl hover:scale-105 transition"
  >
    <h2 className="text-2xl font-bold text-purple-700">🎉 View Events</h2>
    <p className="text-gray-600 mt-2">Browse and register for events</p>
  </div>

  {/* My Registrations */}
  <div
    onClick={() => navigate("/my-registrations")}
    className="bg-white/80 p-8 rounded-2xl shadow-md cursor-pointer hover:shadow-xl hover:scale-105 transition"
  >
    <h2 className="text-2xl font-bold text-purple-700">📋 My Registrations</h2>
    <p className="text-gray-600 mt-2">See events you joined</p>
  </div>

  {/* Profile */}
  <div
    onClick={() => navigate("/profile")}
    className="bg-white/80 p-8 rounded-2xl shadow-md cursor-pointer hover:shadow-xl hover:scale-105 transition"
  >
    <h2 className="text-2xl font-bold text-purple-700">👤 Profile</h2>
    <p className="text-gray-600 mt-2">Manage your details</p>
  </div>
  

</div>
    </div>
  );
}