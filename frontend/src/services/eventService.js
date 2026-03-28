// // import axios from "axios";

// // const API = axios.create({
// //   baseURL: "http://localhost:8081/api/events", // Spring Boot
// // });

// // // Get all events
// // // export const getEvents = () => API.get("/");

// // // // Get single event
// // // export const getEventById = (id) => API.get(`/${id}`);
// // export const getEvents = () => API.get("/");
// // export const getEventById = (id) => API.get(`/${id}`);
// // export const createEvent = (data) => API.post("/", data);
// // export const updateEvent = (id, data) => API.put(`/${id}`, data);
// // export const deleteEvent = (id) => API.delete(`/${id}`);
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8081/api/events",
// });

// // 🔥 Add interceptor
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }

//   return req;
// });

// // APIs
// export const getEvents = () => API.get("/");
// export const getEventById = (id) => API.get(`/${id}`);
// export const createEvent = (data) => API.post("/", data);
// export const updateEvent = (id, data) => API.put(`/${id}`, data);
// export const deleteEvent = (id) => API.delete(`/${id}`);

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081/api/events",
});

// Token interceptor
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// ✅ FIXED APIs
export const getEvents = () => API.get("");          // ❌ "/" hata diya
export const getEventById = (id) => API.get(`/${id}`);
export const createEvent = (data) => API.post("", data); // ❌ "/" hata diya
export const updateEvent = (id, data) => API.put(`/${id}`, data);
export const deleteEvent = (id) => API.delete(`/${id}`);