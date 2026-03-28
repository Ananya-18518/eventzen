import React from "react";
import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-lavender overflow-hidden">
      <h2 className="text-4xl font-bold text-purple-800 mb-8">Select Your Role 💜</h2>
      <div className="flex gap-8">
        <button
          onClick={() => navigate("/login?role=user")}
          className="bg-white hover:bg-white/90 shadow-md px-6 py-4 rounded-xl text-purple-800 font-bold transition transform hover:scale-105"
        >
          User
        </button>
        <button
          onClick={() => navigate("/login?role=admin")}
          className="bg-white hover:bg-white/90 shadow-md px-6 py-4 rounded-xl text-purple-800 font-bold transition transform hover:scale-105"
        >
          Admin
        </button>
      </div>
    </div>
  );
}