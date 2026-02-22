import React from "react";
import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="top-nav">
      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Shop
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Admin Portal
        </NavLink>
      </nav>
    </header>
  );
}