import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);
  return (
    <div className="sidebar" style={{ minWidth: 220, padding: 16, borderRight: "1px solid #e5e7eb", background: "#fff", height: "100%" }}>
      <h6 className="sidebar-title mb-3" style={{ color: "#475569", letterSpacing: ".3px" }}>Menu</h6>
      <ul className="list-unstyled sidebar-links d-flex flex-column gap-2 mb-0">
        <li>
          <Link to="/dashboard" className={`text-decoration-none ${isActive("/dashboard") ? "fw-bold" : ""}`}>
            🏠 Dashboard
          </Link>
        </li>
        <li>
          <Link to="/trip-ideas" className={`text-decoration-none ${isActive("/trip-ideas") ? "fw-bold" : ""}`}>
            ✨ Trip Ideas
          </Link>
        </li>
        <li>
          <Link to="/trips" className={`text-decoration-none ${isActive("/trips") ? "fw-bold" : ""}`}>
            🧭 Trips
          </Link>
        </li>
        <li>
          <Link to="/hotels" className={`text-decoration-none ${isActive("/hotels") ? "fw-bold" : ""}`}>
            🏨 Hotels
          </Link>
        </li>
        <li>
          <Link to="/things-to-do" className={`text-decoration-none ${isActive("/things-to-do") || isActive("/attractions") ? "fw-bold" : ""}`}>
            🗺️ Things to Do
          </Link>
        </li>
      </ul>
    </div>
  );
}
