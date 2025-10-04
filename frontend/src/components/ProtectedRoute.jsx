// src/components/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  // ✅ This must check for the "token" key
  const token = localStorage.getItem("token");

  // If a token exists, show the page. If not, redirect to login.
  return token ? children : <Navigate to="/admin/login" />;
}