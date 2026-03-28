// //Admin will be able to see who registered
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { getAttendeesByEvent } from "../services/attendeeService";

// export default function AdminAttendees() {
//   const { id } = useParams();
//   const [attendees, setAttendees] = useState([]);

//   useEffect(() => {
//     fetchAttendees();
//   }, []);

//   const fetchAttendees = async () => {
//     try {
//       const res = await getAttendeesByEvent(id);
//       setAttendees(res.data);
//     } catch (err) {
//       console.log(err);
//       alert("Failed to load attendees ❌");
//     }
//   };

//   return (
//     <div className="min-h-screen pt-20 bg-lavender px-6">
//       <h1 className="text-3xl text-center font-bold text-purple-800 mb-6">
//         Attendees 👥
//       </h1>

//       {attendees.length === 0 ? (
//         <p className="text-center">No attendees yet</p>
//       ) : (
//         <div className="grid md:grid-cols-3 gap-6">
//           {attendees.map((user) => (
//             <div key={user.id} className="bg-white p-4 rounded shadow">
//               <h2 className="font-bold text-purple-700">{user.name}</h2>
//               <p>{user.email}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAttendeesByEvent } from "../services/attendeeService";

export default function AdminAttendees() {
  const { id } = useParams();
  const [attendees, setAttendees] = useState([]);

  useEffect(() => {
    fetchAttendees();
  }, [id]); // ✅ important

  const fetchAttendees = async () => {
    try {
      const res = await getAttendeesByEvent(id);
      setAttendees(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load attendees ❌");
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-lavender px-6">
      <h1 className="text-3xl text-center font-bold text-purple-800 mb-6">
        Attendees 👥
      </h1>

      {attendees.length === 0 ? (
        <p className="text-center">No attendees yet</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {attendees.map((user) => (
            <div key={user.id} className="bg-white p-4 rounded shadow">
              <h2 className="font-bold text-purple-700">
                {user.name || "No Name"}
              </h2>
              <p>{user.email || "No Email"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}