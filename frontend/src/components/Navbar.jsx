import React from "react";
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  const navigate = useNavigate();

const user = JSON.parse(localStorage.getItem("user"));

const handleLogout = () => {
  localStorage.removeItem("user");
  alert("Logged out successfully ✅");
  navigate("/");

  
};
  return (
    <nav className="bg-purple-200/70 backdrop-blur-md fixed w-full z-10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-purple-800">EventZen 💜</h1>
        <div className="space-x-4">
          <a href="/" className="hover:text-purple-700 transition">Home</a>
          <a href="/roles" className="hover:text-purple-700 transition">Select Role</a>
          <a href="/dashboard" className="hover:text-purple-700 transition">Dashboard</a>
          {user && (
  <button
    onClick={handleLogout}
    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
  >
    Logout 🚪
  </button>
)}

          
        </div>
      </div>
    </nav>
  );
}