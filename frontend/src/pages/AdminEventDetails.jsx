// import React, { useEffect, useState } from "react";
// import { getEventById } from "../services/eventService";
// import { useParams, useNavigate } from "react-router-dom";
// console.log("ADMIN PAGE OPENED");
// export default function AdminEventDetails() {

//   const { id } = useParams();
//   const [event, setEvent] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchEvent();
//   }, []);

//   const fetchEvent = async () => {
//     try {
//       const res = await getEventById(id);
//       setEvent(res.data);
//     } catch (err) {
//       console.log(err);
//       alert("Failed ❌");
//     }
//   };

//   if (!event) return <p className="text-center mt-20">Loading...</p>;

//   return (
//     <div className="min-h-screen pt-20 bg-lavender flex justify-center">
//       <div className="bg-white/80 p-8 rounded-xl shadow-lg w-96">
        
//         <h1 className="text-3xl font-bold text-purple-800 mb-4">
//           {event.title}
//         </h1>

//         <p className="text-gray-700">{event.description}</p>

//         <p className="mt-3">📍 {event.location}</p>
//         <p>📅 {event.date}</p>

//         {/* 💰 BUDGET */}
//         <div className="mt-4 flex justify-between items-center">
//           <p className="font-semibold">💰 Budget: {event.budget}</p>

//           <button
//             onClick={() => navigate(`/admin/budget/${event.id}`)}
//             className="text-blue-600 text-sm"
//           >
//             Manage Budget
//           </button>
//         </div>

//         {/* 🏪 VENDORS */}
// <div className="mt-4">
//   <div className="flex justify-between items-center">
//     <p className="font-semibold">🏪 Vendors</p>

//     <button
//       onClick={() => navigate("/admin/vendors")}
//       className="text-blue-600 text-sm"
//     >
//       Manage Vendors
//     </button>
//   </div>

//   {/* Vendor List */}
//   {event.vendors && event.vendors.length > 0 ? (
//     <ul className="mt-2 text-sm text-gray-700">
//       {event.vendors.map((vendor) => (
//         <li key={vendor.id}>• {vendor.name}</li>
//       ))}
//     </ul>
//   ) : (
//     <p className="text-gray-500 text-sm mt-2">
//       No vendors assigned
//     </p>
//   )}
// </div>
//         {/* 👥 ATTENDEES BUTTON */}
//         <button
//          onClick={() => navigate(`/admin/events/${event.id}/attendees`)}
//           className="mt-6 w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600"
//         >
//           View Attendees 👥
//         </button>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { getEventById } from "../services/eventService";
import { getBudgetByEvent } from "../services/budgetService"; // ✅ ADD
import { useParams, useNavigate } from "react-router-dom";

console.log("ADMIN PAGE OPENED");

export default function AdminEventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [budget, setBudget] = useState(null); // ✅ NEW
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvent();
    fetchBudget(); // ✅ NEW
  }, []);

  const fetchEvent = async () => {
    try {
      const res = await getEventById(id);
      setEvent(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed ❌");
    }
  };

  const fetchBudget = async () => {
    try {
      const res = await getBudgetByEvent(id);
      setBudget(res.data);
    } catch (err) {
      console.log("No budget found");
    }
  };

  if (!event) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen pt-20 bg-lavender flex justify-center">
      <div className="bg-white/80 p-8 rounded-xl shadow-lg w-96">
        
        <h1 className="text-3xl font-bold text-purple-800 mb-4">
          {event.title}
        </h1>

        <p className="text-gray-700">{event.description}</p>

        <p className="mt-3">📍 {event.location}</p>
        <p>📅 {event.date}</p>

        {/* 💰 BUDGET (FIXED) */}
        <div className="mt-4">
          <p className="font-semibold">
            💰 Total Budget: {budget ? budget.totalBudget : "Not Set"}
          </p>

          <p className="text-sm text-gray-600">
            💸 Used: {budget ? budget.usedBudget : 0}
          </p>

          <button
            onClick={() => navigate(`/admin/budget/${event.id}`)}
            className="text-blue-600 text-sm mt-2"
          >
            Manage Budget
          </button>
        </div>

        {/* 🏪 VENDORS */}
        <div className="mt-4">
          <div className="flex justify-between items-center">
            <p className="font-semibold">🏪 Vendors</p>

            <button
              onClick={() => navigate("/admin/vendors")}
              className="text-blue-600 text-sm"
            >
              Manage Vendors
            </button>
          </div>

          {event.vendors && event.vendors.length > 0 ? (
            <ul className="mt-2 text-sm text-gray-700">
              {event.vendors.map((vendor) => (
                <li key={vendor.id}>• {vendor.name}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm mt-2">
              No vendors assigned
            </p>
          )}
        </div>

        <button
          onClick={() => navigate(`/admin/events/${event.id}/attendees`)}
          className="mt-6 w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600"
        >
          View Attendees 👥
        </button>
      </div>
    </div>
  );
}