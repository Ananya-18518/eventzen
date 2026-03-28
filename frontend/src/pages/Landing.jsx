import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-lavender to-softpurple overflow-hidden">
      <h1 className="text-5xl font-bold text-purple-800 mb-6 text-center">Welcome to EventZen 💜</h1>
      <p className="text-purple-700 mb-8 text-center">Your ultimate event management platform</p>
      <Link to="/roles" className="px-6 py-3 bg-white/80 text-purple-800 font-bold rounded-lg hover:bg-white transition">
        Get Started
      </Link>
    </div>
  );
}