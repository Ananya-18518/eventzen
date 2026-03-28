import React, { useEffect, useState } from "react";
import { getAllRegistrations } from "../services/attendeeService";
import jsPDF from "jspdf";

export default function MyRegistrations() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await getAllRegistrations();
      const user = JSON.parse(localStorage.getItem("user"));

      const filtered = res.data.filter(
        (item) => item.email === user?.email
      );

      setData(filtered);
    } catch (err) {
      console.log(err);
    }
  };

  // 🎟️ DOWNLOAD TICKET FUNCTION
  const downloadTicket = (event) => {
    const user = JSON.parse(localStorage.getItem("user"));

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("🎟️ EVENT TICKET", 20, 20);

    doc.setFontSize(12);
    doc.text(`Event: ${event?.title}`, 20, 40);
    doc.text(`Name: ${user?.name}`, 20, 50);
    doc.text(`Email: ${user?.email}`, 20, 60);
    doc.text(`Date: ${event?.date}`, 20, 70);
    doc.text(`Location: ${event?.location || "N/A"}`, 20, 80);

    doc.save(`${event?.title}_ticket.pdf`);
  };

  return (
    <div className="min-h-screen pt-20 bg-lavender px-6">
      <h1 className="text-3xl font-bold text-purple-800 mb-6">
        My Registrations 📋
      </h1>

      {data.length === 0 ? (
        <p>No registrations yet ❌</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white/90 p-6 rounded-2xl shadow-md hover:shadow-lg transition"
            >
              {/* EVENT TITLE */}
              <h2 className="text-xl font-bold text-purple-700">
                {item.event?.title || "No Title"}
              </h2>

              {/* DESCRIPTION */}
              <p className="text-gray-600 mt-2">
                {item.event?.description || "No Description"}
              </p>

              {/* DATE + LOCATION */}
              <div className="text-sm text-gray-600 mt-3">
                <p>📅 {item.event?.date || "No Date"}</p>
                <p>📍 {item.event?.location || "No Location"}</p>
              </div>

              {/* DOWNLOAD BUTTON */}
              <button
                onClick={() => downloadTicket(item.event)}
                className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Download Ticket 🎟️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}