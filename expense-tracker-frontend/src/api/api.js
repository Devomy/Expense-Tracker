import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const login = async (username, password) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    username,
    password,
  });
  const token = response.data.token;
  localStorage.setItem("token", token);
  return token;
};

export const register = async (username, password) => {
  return axios.post(`${API_URL}/auth/register`, { username, password });
};

const authHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getExpenses = async () => {
  const response = await axios.get(`${API_URL}/expenses`, {
    headers: authHeader(),
  });
  return response.data;
};

export const addExpense = async (expense) => {
  const response = await axios.post(`${API_URL}/expenses`, expense, {
    headers: authHeader(),
  });
  return response.data;
};

export const deleteExpense = async (id) => {
  await axios.delete(`${API_URL}/expenses/${id}`, { headers: authHeader() });
};
