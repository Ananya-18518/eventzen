import React, { useEffect, useState } from "react";
import { getEventById } from "../services/eventService";
import { useParams } from "react-router-dom";
import { registerForEvent } from "../services/attendeeService";
console.log("user PAGE OPENED");
export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const res = await getEventById(id);
      setEvent(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load event ❌");
    }
  };

 const handleRegister = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    console.log("USER FROM LOCALSTORAGE:", user); // ✅ DEBUG

    if (!user || !user.name || !user.email) {
      alert("User data missing! Please login again ❌");
      return;
    }

    await registerForEvent(event.id, {
      name: user.name,
      email: user.email,
    });

    alert("Registered successfully 🎉");

  } catch (err) {
    console.log(err);
    alert("Registration failed ❌");
  }
};
  if (!event) return <p className="text-center mt-20">Loading...</p>;

  return (
  <div className="min-h-screen pt-20 bg-lavender flex justify-center items-start px-4">
    
    <div className="bg-white/90 p-8 rounded-2xl shadow-lg w-full max-w-2xl">
      
      {/* TITLE */}
      <h1 className="text-3xl font-bold text-purple-800 mb-4">
        {event.title}
      </h1>

      {/* DESCRIPTION */}
      <p className="text-gray-700 mb-4">
        {event.description}
      </p>

      {/* INFO ROW */}
      <div className="flex flex-wrap justify-between text-sm text-gray-600 mb-4">
        <p>📅 {event.date}</p>
        <p>📍 {event.location || "Location not specified"}</p>
      </div>

      {/* REGISTER BUTTON */}
      <button
        onClick={handleRegister}
        className="mt-4 w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition"
      >
        Register for Event 🎉
      </button>

    </div>
  </div>
);
}