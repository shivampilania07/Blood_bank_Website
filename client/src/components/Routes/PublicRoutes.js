import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { getDefaultRouteForRole } from "../../services/authService";

const PublicRoutes = ({ children }) => {
  const { token, user } = useSelector((state) => state.auth);
  const storedToken = token || localStorage.getItem("token");

  if (storedToken) {
    return <Navigate to={getDefaultRouteForRole(user?.role)} replace />;
  }

  return children;
};

export default PublicRoutes;
