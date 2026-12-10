import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../../redux/features/auth/authAction";
import { getDefaultRouteForRole } from "../../services/authService";
import Spinner from "../Shared/Spinner";

const ProtectedRoutes = ({ children, allowedRoles }) => {
  const dispatch = useDispatch();
  const { user, token, loading } = useSelector((state) => state.auth);
  const storedToken = token || localStorage.getItem("token");

  useEffect(() => {
    if (storedToken && !user) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, storedToken, user]);

  if (!storedToken) {
    return <Navigate to="/login" replace />;
  }

  if (!user && loading) {
    return <Spinner />;
  }

  if (!user) {
    return <Spinner />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={getDefaultRouteForRole(user.role)} replace />;
  }

  return children;
};

export default ProtectedRoutes;
