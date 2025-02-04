import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="header">
      <nav className="nav_container">
        <div className="logo">
          <img src="/src/img/logo.png" alt="logo" />
          <div className="name">IoT-PROJECT</div>
        </div>
        <div className="nav_list">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            MAIN
          </NavLink>
          <NavLink
            to="/sense-hat-overlay"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            SENSE HAT OVERLAY
          </NavLink>
          <NavLink
            to="/rpy-graphs"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            RPY GRAPHS
          </NavLink>
          <NavLink
            to="/sensor-graphs"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            SENSORS GRAPHS
          </NavLink>
          <NavLink
            to="/output-manager"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            OUTPUT MANAGER
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
