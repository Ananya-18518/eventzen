import axios from "axios";

const BASE_URL = "http://localhost:5216/api/budget";

// ✅ Create Budget
export const createBudget = (data) => {
  return axios.post(BASE_URL, data);
};

// ✅ Get Budget by EventId
export const getBudgetByEvent = (eventId) => {
  return axios.get(`${BASE_URL}/${eventId}`);
};

// ✅ Add Expense
export const addExpense = (data) => {
  return axios.post(`${BASE_URL}/expense`, data);
};

export const getAllBudgets = () => {
  return axios.get("http://localhost:5216/api/budget");
};