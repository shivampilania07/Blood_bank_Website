import React from "react";
import { BiDonateBlood, BiUserCircle } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { logout } from "../../../redux/features/auth/authSlice";
import { getDefaultRouteForRole } from "../../../services/authService";

const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  const homePath = getDefaultRouteForRole(user?.role);

  return (
    <nav className="navbar">
      <div className="container-fluid">
        <div className="navbar-brand">
          <BiDonateBlood color="red" /> Blood Bank App
        </div>
        <ul className="navbar-nav flex-row align-items-center">
          <li className="nav-item mx-3">
            <p className="nav-link mb-0">
              <BiUserCircle /> Welcome{" "}
              {user?.name || user?.hospitalName || user?.organizationName}{" "}
              &nbsp;
              <span className="badge text-bg-secondary">{user?.role}</span>
            </p>
          </li>

          {user?.role === "organization" &&
            location.pathname !== "/analytics" && (
              <li className="nav-item mx-3">
                <Link to="/analytics" className="nav-link">
                  Analytics
                </Link>
              </li>
            )}

          {location.pathname !== homePath && (
            <li className="nav-item mx-3">
              <Link to={homePath} className="nav-link">
                Home
              </Link>
            </li>
          )}

          <li className="nav-item mx-3">
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
