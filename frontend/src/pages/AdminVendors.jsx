// import React, { useEffect, useState } from "react";
// import {
//   getVendors,
//   addVendor,
//   deleteVendor,
//   updateVendor,
//   assignVendor,
// } from "../services/vendorService";

// export default function AdminVendors() {
//   const [vendors, setVendors] = useState([]);

//   const [name, setName] = useState("");
//   const [serviceType, setServiceType] = useState("");
//   const [contact, setContact] = useState("");

//   useEffect(() => {
//     fetchVendors();
//   }, []);

//   const fetchVendors = async () => {
//     const res = await getVendors();
//     setVendors(res.data);
//   };

//   // ➕ ADD
//   const handleAdd = async () => {
//     await addVendor({ name, serviceType, contact });
//     alert("Vendor added ✅");
//     fetchVendors();
//   };

//   // ❌ DELETE
//   const handleDelete = async (id) => {
//     await deleteVendor(id);
//     alert("Deleted ❌");
//     fetchVendors();
//   };

//   // ✏️ UPDATE
//   const handleUpdate = async (v) => {
//     const newName = prompt("New Name", v.name);
//     const newService = prompt("New Service", v.serviceType);
//     const newContact = prompt("New Contact", v.contact);

//     await updateVendor(v.id, {
//       name: newName,
//       serviceType: newService,
//       contact: newContact,
//     });

//     alert("Updated ✏️");
//     fetchVendors();
//   };

//   // 🔗 ASSIGN
//   const handleAssign = async (vendorId) => {
//     const eventId = prompt("Enter Event ID");

//     await assignVendor(eventId, vendorId);
//     alert("Assigned 🎯");
//   };

//   return (
//     <div className="min-h-screen pt-20 bg-lavender px-6">
//       <h1 className="text-4xl text-center font-bold text-purple-800 mb-6">
//         Vendors 💜
//       </h1>

//       {/* ADD FORM */}
//       <div className="bg-white/80 p-6 rounded-xl shadow-md mb-8 w-96 mx-auto">
//         <input
//           placeholder="Vendor Name"
//           className="w-full p-2 mb-2 border rounded"
//           onChange={(e) => setName(e.target.value)}
//         />
//         <input
//           placeholder="Service Type"
//           className="w-full p-2 mb-2 border rounded"
//           onChange={(e) => setServiceType(e.target.value)}
//         />
//         <input
//           placeholder="Contact"
//           className="w-full p-2 mb-2 border rounded"
//           onChange={(e) => setContact(e.target.value)}
//         />

//         <button
//           onClick={handleAdd}
//           className="w-full bg-purple-500 text-white py-2 rounded"
//         >
//           Add Vendor
//         </button>
//       </div>

//       {/* VENDOR CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {vendors.map((v) => (
//           <div
//             key={v.id}
//             className="bg-white/80 p-6 rounded-xl shadow-md"
//           >
//             <h2 className="text-xl font-bold text-purple-700">
//               {v.name}
//             </h2>
//             <p>{v.serviceType}</p>
//             <p>{v.contact}</p>

//             <div className="mt-4 flex justify-between text-sm">
//               <button onClick={() => handleAssign(v.id)}>Assign</button>
//               <button onClick={() => handleUpdate(v)}>Update</button>
//               <button onClick={() => handleDelete(v.id)}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import {
  getVendors,
  addVendor,
  deleteVendor,
  updateVendor,
  assignVendor,
} from "../services/vendorService";

export default function AdminVendors() {
  const [vendors, setVendors] = useState([]);

  const [name, setName] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [contact, setContact] = useState("");

  // ✏️ EDIT STATE
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const res = await getVendors();
      setVendors(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load vendors ❌");
    }
  };

  // 🔥 ADD + UPDATE COMBINED
  const handleSubmit = async () => {
    try {
      if (isEditing) {
        await updateVendor(editId, { name, serviceType, contact });
        alert("Vendor updated ✏️");
      } else {
        await addVendor({ name, serviceType, contact });
        alert("Vendor added ✅");
      }

      // reset form
      setName("");
      setServiceType("");
      setContact("");
      setIsEditing(false);
      setEditId(null);

      fetchVendors();
    } catch (err) {
      console.log(err);
      alert("Operation failed ❌");
    }
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    try {
      await deleteVendor(id);
      alert("Deleted ❌");
      fetchVendors();
    } catch (err) {
      console.log(err);
      alert("Delete failed ❌");
    }
  };

  // ✏️ START EDIT (AUTO FILL FORM)
  const handleEditClick = (v) => {
    setIsEditing(true);
    setEditId(v.id);
    setName(v.name);
    setServiceType(v.serviceType);
    setContact(v.contact);
  };

  // 🔗 ASSIGN
  const handleAssign = async (vendorId) => {
    try {
      const eventId = prompt("Enter Event ID");
      if (!eventId) return;

      await assignVendor(eventId, vendorId);
      alert("Assigned 🎯");
    } catch (err) {
      console.log(err);
      alert("Assign failed ❌");
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-lavender px-6">
      <h1 className="text-4xl text-center font-bold text-purple-800 mb-6">
        Vendors 💜
      </h1>

      {/* FORM */}
      <div className="bg-white/80 p-6 rounded-xl shadow-md mb-8 w-96 mx-auto">
        <h2 className="text-xl font-bold text-purple-700 mb-3 text-center">
          {isEditing ? "Update Vendor ✏️" : "Add Vendor "}
        </h2>

        <input
          value={name}
          placeholder="Vendor Name"
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          value={serviceType}
          placeholder="Service Type"
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setServiceType(e.target.value)}
        />

        <input
          value={contact}
          placeholder="Contact"
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setContact(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600"
        >
          {isEditing ? "Update Vendor" : "Add Vendor"}
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vendors.map((v) => (
          <div
            key={v.id}
            className="bg-white/80 p-6 rounded-xl shadow-md"
          >
            <h2 className="text-xl font-bold text-purple-700">
              {v.name}
            </h2>
            <p>{v.serviceType}</p>
            <p>{v.contact}</p>

            <div className="mt-4 flex justify-between text-sm">
              <button
                onClick={() => handleAssign(v.id)}
                className="text-blue-600"
              >
                Assign
              </button>

              <button
                onClick={() => handleEditClick(v)}
                className="text-yellow-600"
              >
                Update
              </button>

              <button
                onClick={() => handleDelete(v.id)}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}