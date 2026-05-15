import { Navigate } from "react-router-dom";

function PublicOnlyRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return children;

  return (
    <Navigate
      to={role === "ADMIN" ? "/admin/dashboard" : "/dashboard"}
      replace
    />
  );
}

export default PublicOnlyRoute;
