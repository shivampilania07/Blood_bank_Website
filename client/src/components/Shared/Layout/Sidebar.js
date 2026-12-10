import React from "react";
import { useSelector } from "react-redux";
import { useLocation, Link } from "react-router-dom";
import { userMenu } from "./Menus/userMenu";
import "../../../styles/layout.css";

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const visibleMenus = userMenu.filter((menu) =>
    menu.roles.includes(user?.role),
  );

  return (
    <div className="sidebar">
      <div className="menu">
        {visibleMenus.map((menu) => {
          const isActive = location.pathname === menu.path;
          return (
            <div
              className={`menu-item ${isActive ? "active" : ""}`}
              key={menu.path}
            >
              <i className={menu.icon}></i>
              <Link to={menu.path}>{menu.name}</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
