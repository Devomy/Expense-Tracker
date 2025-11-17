import axios from "axios";

const API_URL =
  "http://expense-tracker-backend-env.eba-csjmi2aj.us-east-2.elasticbeanstalk.com/api";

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
  const res = await axios.get(`${API_URL}/expenses`, { headers: authHeader() });
  return res.data;
};

export const addExpense = async (expense) => {
  const res = await axios.post(`${API_URL}/expenses`, expense, {
    headers: authHeader(),
  });
  return res.data;
};

export const updateExpense = async (id, expense) => {
  const response = await axios.put(`${API_URL}/expenses/${id}`, expense, {
    headers: authHeader(),
  });
  return response.data;
};

export const deleteExpense = async (id) => {
  await axios.delete(`${API_URL}/expenses/${id}`, { headers: authHeader() });
};

export const searchExpenses = async (keyword) => {
  const res = await axios.get(`${API_URL}/expenses/search`, {
    params: { keyword },
    headers: authHeader(),
  });
  return res.data;
};

export const getByCategory = async (category) => {
  const res = await axios.get(`${API_URL}/expenses/category`, {
    params: { category },
    headers: authHeader(),
  });
  return res.data;
};
