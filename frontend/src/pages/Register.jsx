import React, { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [params] = useSearchParams();
  const role = params.get("role") || "user"; // default to user if no role
  const navigate = useNavigate();

  // const handleRegister = async () => {
  //   try {
  //     console.log("Registering with:", { name, email, password, role });
  //     await registerUser({ name, email, password, role });

  //     alert("Registered successfully 💜");
  //     navigate(`/login?role=${role}`);
  //   } catch (err) {
  //     console.log(err);
  //     alert("Registration failed ❌");
  //   }
  // };
  const handleRegister = async () => {
  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    await registerUser({ name, email, password, role });

    alert("Registered successfully 💜");
    navigate(`/login?role=${role}`);
  } catch (err) {
    alert(err.response?.data?.message || "Registration failed ❌");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-lavender">
      <div className="bg-white/80 p-8 rounded-xl shadow-md w-80">
        <h2 className="text-2xl font-bold text-purple-700 mb-4 text-center">
          Register 💜 ({role})
        </h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600"
        >
          Register
        </button>

        {/* 🔁 Toggle */}
        <p className="mt-4 text-center text-gray-600">
          Already registered?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-purple-600 cursor-pointer font-semibold"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}