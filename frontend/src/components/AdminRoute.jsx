import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;

  return role === "ADMIN"
    ? children
    : <Navigate to="/dashboard" replace />;
}

export default AdminRoute;
