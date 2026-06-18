import { Navigate } from "react-router-dom";

function PrivateRoute({
  children,
  adminOnly = false,
}) {
  const token =
    localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (!token) {
    return <Navigate to="/" />;
  }

  if (
    adminOnly &&
    user?.role !== "admin"
  ) {
    return (
      <Navigate
        to="/dashboard"
      />
    );
  }

  return children;
}

export default PrivateRoute;