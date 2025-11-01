import axios from "axios";

// Define the base URL manually since VITE_API_BASE is undefined
const API_BASE = "http://localhost:5000/api/transactions";

export const fetchTransactions = async () => {
  const res = await axios.get(API_BASE);
  return res.data;
};

export const addTransaction = async (transaction) => {
  const res = await axios.post(API_BASE, transaction);
  return res.data;
};

export const deleteTransaction = async (id) => {
  const res = await axios.delete(`${API_BASE}/${id}`);
  return res.data;
};
