// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8081/api/attendees",
// });

// // Register to event
// export const registerForEvent = (eventId, data) =>
//   API.post(`/${eventId}`, data);

// // Get all attendees
// export const getAttendeesByEvent = (eventId) =>
//   API.get(`/${eventId}`);
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081/api/attendees",
});

// Register to event
export const registerForEvent = (eventId, data) =>
  API.post(`/${eventId}`, data);
// Get attendees of specific event
export const getAttendeesByEvent = (eventId) =>
  API.get(`/${eventId}`);

export const getAllRegistrations = () => API.get("/");

