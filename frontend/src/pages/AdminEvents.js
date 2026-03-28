import React, { useEffect, useState } from "react";
import {
  getEvents,
  createEvent,
  deleteEvent,
  updateEvent,
} from "../services/eventService";
import { useNavigate } from "react-router-dom";

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    location: "",
    date: "",
    description: "",
    budget: "",
  });

  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await getEvents();
    setEvents(res.data);
  };

  const handleSubmit = async () => {
    if (editId) {
      await updateEvent(editId, form);
      alert("Event updated 💜");
      setEditId(null);
    } else {
      await createEvent(form);
      alert("Event created successfully 🎉");
    }

    setForm({
      title: "",
      location: "",
      date: "",
      description: "",
      budget: "",
    });

    fetchEvents();
  };

  const handleDelete = async (id) => {
    await deleteEvent(id);
    alert("Deleted ❌");
    fetchEvents();
  };

  const handleEdit = (event) => {
    setForm(event);
    setEditId(event.id);
  };

  return (
    // <div className="min-h-screen pt-20 bg-lavender px-6">
    //   <h1 className="text-3xl font-bold text-purple-800 mb-6">
    <div className="min-h-screen pt-20 bg-lavender px-6">
      <h1 className="text-4xl text-center font-bold text-purple-800 mb-6">
        Manage Events 🎉
      </h1>

      {/* FORM */}
      {/* <div className="bg-white/80 p-6 rounded-xl shadow-md mb-6"> */}
      <div className="bg-white/80 p-6 rounded-xl shadow-md mb-8 w-96 mx-auto">
        <input
          placeholder="Event Title"
          className="w-full p-2 mb-2 border rounded"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Location"
          className="w-full p-2 mb-2 border rounded"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <input
          type="date"
          className="w-full p-2 mb-2 border rounded"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          placeholder="Budget"
          className="w-full p-2 mb-2 border rounded"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
        />

        <textarea
          placeholder="Description"
          className="w-full p-2 mb-2 border rounded"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600"
        >
          {editId ? "Update Event" : "Create Event"}
        </button>
      </div>

      {/* EVENT CARDS */}
      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white/80 p-6 rounded-xl shadow-md"
          >
            <h2 className="text-xl font-bold text-purple-700">
              {event.title}
            </h2>
            <p>{event.location}</p>
            <p>{event.date}</p>

            <div className="flex gap-4 mt-4 text-sm">
              <span
                onClick={() => navigate(`/admin/events/${event.id}`)}
                className="text-blue-600 cursor-pointer"
              >
                View
              </span>

              <span
                onClick={() => handleEdit(event)}
                className="text-green-600 cursor-pointer"
              >
                Edit
              </span>

              <span
                onClick={() => handleDelete(event.id)}
                className="text-red-600 cursor-pointer"
              >
                Delete
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}