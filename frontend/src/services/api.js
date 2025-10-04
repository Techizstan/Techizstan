// src/services/api.js

import axios from "axios";

// ✅ The baseURL must include the "/api" prefix
const api = axios.create({
  baseURL: "http://localhost:5000/api", 
});

// This part automatically adds the login token to future requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;