// import React, { useState, useEffect } from "react";

// export default function Profile() {
//   const [user, setUser] = useState({});
//   const [image, setImage] = useState(null);

//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     setUser(storedUser || {});
//   }, []);

//   const handleImageChange = (e) => {
//     setImage(URL.createObjectURL(e.target.files[0]));
//   };

//   return (
//     <div className="min-h-screen pt-20 bg-lavender flex justify-center">
//       <div className="bg-white/80 p-8 rounded-xl shadow-md w-96 text-center">
        
//         <h1 className="text-3xl font-bold text-purple-800 mb-6">
//           Profile 👤
//         </h1>

//         {/* Profile Image */}
//         <div className="mb-4">
//           <img
//             src={image || "https://via.placeholder.com/100"}
//             alt="profile"
//             className="w-24 h-24 rounded-full mx-auto object-cover"
//           />
//         </div>

//         <input type="file" onChange={handleImageChange} />

//         {/* User Info */}
//         <p className="text-gray-700 mt-4">Name: {user?.name}</p>
//         <p className="text-gray-700 mt-2">Email: {user?.email}</p>

//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState({});
  const [image, setImage] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const savedImage = localStorage.getItem("profileImage");

    setUser(storedUser || {});
    setImage(savedImage || "");
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);

      // ✅ SAVE IMAGE IN LOCALSTORAGE
      localStorage.setItem("profileImage", reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-lavender flex justify-center items-start">
      
      <div className="bg-white/90 p-6 rounded-2xl shadow-lg w-80 text-center hover:shadow-xl transition">
        
        <h1 className="text-2xl font-bold text-purple-800 mb-4">
          Profile 👤
        </h1>

        {/* PROFILE IMAGE */}
        <div className="mb-3">
          <img
            src={image || "https://via.placeholder.com/100"}
            alt="profile"
            className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-purple-400"
          />
        </div>

        {/* FILE INPUT */}
        <input
          type="file"
          onChange={handleImageChange}
          className="text-sm mb-3"
        />

        {/* USER INFO */}
        <div className="text-gray-700 text-sm space-y-1">
          <p><span className="font-semibold">Name:</span> {user?.name}</p>
          <p><span className="font-semibold">Email:</span> {user?.email}</p>
        </div>

      </div>
    </div>
  );
}