import React, { useEffect, useState } from "react";
import { getEvents } from "../services/eventService";
import { useNavigate } from "react-router-dom";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await getEvents();
      setEvents(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load events ❌");
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-lavender px-6">
      <h1 className="text-4xl font-bold text-purple-800 mb-6 text-center">
        Events 💜
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            onClick={() => navigate(`/events/${event.id}`)}
            className="bg-white/80 p-6 rounded-xl shadow-md cursor-pointer transform hover:scale-105 hover:shadow-xl transition"
          >
            <h2 className="text-xl font-bold text-purple-700">
              {event.title}
            </h2>
            <p className="text-gray-600 mt-2">{event.description}</p>
            <p className="text-sm text-purple-600 mt-2">
              📅 {event.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}