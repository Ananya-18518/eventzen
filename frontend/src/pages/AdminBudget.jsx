// import React, { useState } from "react";
//  import { createBudget, addExpense } from "../services/budgetService";

// export default function AdminBudget() {
//   const [budgets, setBudgets] = useState([]);

//  const [form, setForm] = useState({
//   eventId: "",
//   totalBudget: "",
//   expense: "",
// });

//   const [editIndex, setEditIndex] = useState(null);

//   // ➕ CREATE / UPDATE
 

// const handleSubmit = async () => {
//   try {
//     if (!form.eventId || !form.totalBudget) {
//       alert("Fill all fields ❌");
//       return;
//     }

//     // ✅ create budget
//     await createBudget({
//       eventId: Number(form.eventId),
//       totalBudget: Number(form.totalBudget),
//     });

//     // ✅ add expense (optional)
//     if (form.expense) {
//       await addExpense({
//         eventId: Number(form.eventId),
//         description: "Initial Expense",
//         amount: Number(form.expense),
//       });
//     }

//     alert("Budget Created ✅");

//   } catch (err) {
//     console.log(err);
//     alert("Error ❌");
//   }
// };
//   // ✏️ EDIT
//   const handleEdit = (index) => {
//     setForm(budgets[index]);
//     setEditIndex(index);
//   };

//   // ❌ DELETE
//   const handleDelete = (index) => {
//     const updated = budgets.filter((_, i) => i !== index);
//     setBudgets(updated);
//     alert("Deleted ❌");
//   };

//   return (
//     <div className="min-h-screen pt-20 bg-lavender px-6">
//       <h1 className="text-4xl text-center font-bold text-purple-800 mb-6">
//         Budget Management 💰
//       </h1>

//       {/* FORM */}
//       <div className="bg-white p-6 rounded-xl shadow-md w-96 mx-auto mb-8">
//         <input
//           placeholder="Event Name"
//           className="w-full p-2 mb-2 border rounded"
//           value={form.eventName}
//           onChange={(e) =>
//             setForm({ ...form, eventName: e.target.value })
//           }
//         />

//         <input
//           placeholder="Planned Budget"
//           className="w-full p-2 mb-2 border rounded"
//           value={form.planned}
//           onChange={(e) =>
//             setForm({ ...form, planned: e.target.value })
//           }
//         />

//         <input
//           placeholder="Total Expense"
//           className="w-full p-2 mb-2 border rounded"
//           value={form.expense}
//           onChange={(e) =>
//             setForm({ ...form, expense: e.target.value })
//           }
//         />

//         <button
//           onClick={handleSubmit}
//           className="w-full bg-purple-500 text-white py-2 rounded"
//         >
//           {editIndex !== null ? "Update" : "Create"}
//         </button>
//       </div>

//       {/* CARDS */}
//       <div className="grid md:grid-cols-3 gap-6">
//         {budgets.map((b, index) => (
//           <div
//             key={index}
//             className="bg-white p-6 rounded-xl shadow-md"
//           >
//             <h2 className="text-xl font-bold text-purple-700">
//               {b.eventName}
//             </h2>

//             <p className="mt-2">💰 Planned: {b.planned}</p>
//             <p>💸 Expense: {b.expense}</p>

//             <div className="flex gap-4 mt-4 text-sm">
//               <span
//                 onClick={() => handleEdit(index)}
//                 className="text-green-600 cursor-pointer"
//               >
//                 Edit
//               </span>

//               <span
//                 onClick={() => handleDelete(index)}
//                 className="text-red-600 cursor-pointer"
//               >
//                 Delete
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { createBudget, addExpense, getAllBudgets  } from "../services/budgetService";
import { getEvents } from "../services/eventService"; // ✅ events fetch

export default function AdminBudget() {

  const [events, setEvents] = useState([]); // 🔥 events list
  const [budgets, setBudgets] = useState([]);

  const [form, setForm] = useState({
    eventId: "",
    eventName: "",
    totalBudget: "",
    expense: "",
  });

  const [editIndex, setEditIndex] = useState(null);

  // ✅ fetch events
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await getEvents();
      setEvents(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
  fetchBudgets();
  fetchEvents();
}, []);

// const fetchBudgets = async () => {
//   try {
//     const res = await getAllBudgets();
//     setBudgets(res.data);
//   } catch (err) {
//     console.log(err);
//   }
// };
const fetchBudgets = async () => {
  try {
    const res = await getAllBudgets();
    console.log("BUDGET DATA 👉", res.data); // 👈 ADD THIS
    setBudgets(res.data);
  } catch (err) {
    console.log(err);
  }
};

  // ✅ CREATE / UPDATE
  const handleSubmit = async () => {
  try {
    if (!form.eventId || !form.totalBudget) {
      alert("Fill all fields ❌");
      return;
    }

    await createBudget({
      eventId: Number(form.eventId),
      totalBudget: Number(form.totalBudget),
    });

    if (form.expense) {
      await addExpense({
        eventId: Number(form.eventId),
        description: "Expense",
        amount: Number(form.expense),
      });
    }

    await fetchBudgets(); // 🔥 FIX

    alert("Saved ✅");

    setForm({
      eventId: "",
      eventName: "",
      totalBudget: "",
      expense: "",
    });

  } catch (err) {
    console.log(err);
    alert("Error ❌");
  }
};

  // ✏️ EDIT
  const handleEdit = (index) => {
    setForm(budgets[index]);
    setEditIndex(index);
  };

  // ❌ DELETE
  const handleDelete = (index) => {
    const updated = budgets.filter((_, i) => i !== index);
    setBudgets(updated);
  };

  return (
    <div className="min-h-screen pt-20 bg-lavender px-6">
      <h1 className="text-4xl text-center font-bold text-purple-800 mb-6">
        Budget Management 💰
      </h1>

      {/* FORM */}
      <div className="bg-white p-6 rounded-xl shadow-md w-96 mx-auto mb-8">

        {/* ✅ EVENT DROPDOWN */}
        <select
          className="w-full p-2 mb-2 border rounded"
          value={form.eventId}
          onChange={(e) => {
            const selectedEvent = events.find(ev => ev.id == e.target.value);
            setForm({
              ...form,
              eventId: e.target.value,
              eventName: selectedEvent?.title || ""
            });
          }}
        >
          <option value="">Select Event</option>
          {events.map((ev) => (
            <option key={ev.id} value={ev.id}>
              {ev.title}
            </option>
          ))}
        </select>

        <input
          placeholder="Total Budget"
          className="w-full p-2 mb-2 border rounded"
          value={form.totalBudget}
          onChange={(e) =>
            setForm({ ...form, totalBudget: e.target.value })
          }
        />

        <input
          placeholder="Expense"
          className="w-full p-2 mb-2 border rounded"
          value={form.expense}
          onChange={(e) =>
            setForm({ ...form, expense: e.target.value })
          }
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-purple-500 text-white py-2 rounded"
        >
          {editIndex !== null ? "Update" : "Create"}
        </button>
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6">
        {budgets.map((b, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-md">

            <h2 className="text-xl font-bold text-purple-700">
              {b.eventName}
            </h2>

            <p className="mt-2">💰 Budget: {b.totalBudget}</p>
            <p>💸 Expense: {b.expense}</p>

            <div className="flex gap-4 mt-4 text-sm">
              <span
                onClick={() => handleEdit(index)}
                className="text-green-600 cursor-pointer"
              >
                Edit
              </span>

              <span
                onClick={() => handleDelete(index)}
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