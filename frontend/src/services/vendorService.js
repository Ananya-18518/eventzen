import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081/api"
});

export const getVendors = () => API.get("/vendors");
export const addVendor = (data) => API.post("/vendors", data);
export const deleteVendor = (id) => API.delete(`/vendors/${id}`);
export const updateVendor = (id, data) => API.put(`/vendors/${id}`, data);

// assign vendor to event
export const assignVendor = (eventId, vendorId) =>
  API.post(`/events/${eventId}/vendors/${vendorId}`);