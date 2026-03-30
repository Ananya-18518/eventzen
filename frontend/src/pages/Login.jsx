import React, { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [params] = useSearchParams();
  const role = params.get("role"); // user/admin
  const navigate = useNavigate();

  // const handleLogin = async () => {
  //   try {
  //     const res = await loginUser({ email, password });

  //     // save token
  //     localStorage.setItem("token", res.data.token);
  //     localStorage.setItem("role", res.data.role);

  //     // redirect based on role
  //     if (res.data.role === "admin") {
  //       navigate("/dashboard/admin");
  //     } else {
  //       navigate("/dashboard/user");
  //     }
  //   } catch (err) {
  //     alert("Login Failed ❌");
  //     console.log(err);
  //   }
  // };
// const handleLogin = async () => {
//   try {
//     const res = await loginUser({ email, password });

//     console.log(res.data);

//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("role", res.data.role);

//     if (res.data.role === "admin") {
//       navigate("/dashboard/admin");
//     } else {
//       navigate("/dashboard/user");
//     }

//   } catch (err) {
//     alert("Login Failed ❌");
//     console.log(err);
//   }
// };
// const handleLogin = async () => {
//   try {
//     const res = await loginUser({ email, password });

//     console.log(res.data);

//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("role", res.data.role);

//     // ✅ ADD THIS (IMPORTANT)
//     localStorage.setItem(
//       "user",
//       JSON.stringify({
//         name: res.data.name,
//         email: res.data.email,
//       })
//     );

//     if (res.data.role === "admin") {
//       navigate("/dashboard/admin");
//     } else {
//       navigate("/dashboard/user");
//     }

//   } catch (err) {
//     alert("Login Failed ❌");
//     console.log(err);
//   }
// };

// const handleLogin = async () => {
//   try {
//     const res = await loginUser({ email, password });

//     console.log("FULL RESPONSE:", res.data);

//     // 🔥 old data clear (important)
//     localStorage.clear();

//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("role", res.data.role);

//     // ✅ CORRECT USER STORE
//     localStorage.setItem(
//       "user",
//       JSON.stringify({
//         name: res.data.user?.name,
//         email: res.data.user?.email,
//       })
//     );

//     console.log("STORED USER:", {
//       name: res.data.user?.name,
//       email: res.data.user?.email,
//     });

//     if (res.data.role === "admin") {
//       navigate("/dashboard/admin");
//     } else {
//       navigate("/dashboard/user");
//     }

//   } catch (err) {
//     alert("Login Failed ❌");
//     console.log(err);
//   }
// };
const handleLogin = async () => {
  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await loginUser({ email, password });

    localStorage.clear();

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: res.data.user?.name,
        email: res.data.user?.email,
      })
    );

    if (res.data.role === "admin") {
      navigate("/dashboard/admin");
    } else {
      navigate("/dashboard/user");
    }

  } catch (err) {
    alert(err.response?.data?.message || "Login Failed ❌");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-lavender">
      <div className="bg-white/80 p-8 rounded-xl shadow-md w-80">
        <h2 className="text-2xl font-bold text-purple-800 mb-4 text-center">
          Login  ({role})
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 rounded border"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 rounded border"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600"
        >
          Login
        </button>

        <p className="text-sm mt-3 text-center">
          Don’t have an account?{" "}
          <span
            className="text-purple-700 cursor-pointer"
            onClick={() => navigate(`/register?role=${role}`)}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}