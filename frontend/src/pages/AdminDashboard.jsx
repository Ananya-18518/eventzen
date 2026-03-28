import React from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-24 bg-lavender px-10">
      <h1 className="text-4xl font-bold text-purple-800 mb-10">
        🎉 Admin Dashboard 💜
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div
          onClick={() => navigate("/admin/events")}
          className="bg-white/80 p-8 rounded-2xl shadow-md cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold text-purple-700">Manage Events</h2>
          <p className="text-gray-600 mt-2">Create and manage events</p>
        </div>

        <div
  onClick={() => navigate("/admin/vendors")}
  className="bg-white/80 p-8 rounded-2xl shadow-md cursor-pointer hover:scale-105 transition"
>
  <h2 className="text-2xl font-bold text-purple-700">Vendors</h2>
  <p className="text-gray-600 mt-2">
    Add, update & assign vendors
  </p>
</div>

        <div onClick={() => navigate("/admin/budget")}
         className="bg-white/80 p-8 rounded-2xl shadow-md cursor-pointer hover:scale-105 transition">
          <h2 className="text-2xl font-bold text-purple-700">Budget</h2>
          <p className="text-gray-600 mt-2">Track expenses</p>
        </div>

      </div>
    </div>
  );
}