import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const predictFood = (foodName) =>
  API.post("/predict", { food_name: foodName });

export const logout = () => {
  localStorage.removeItem("token");
};
