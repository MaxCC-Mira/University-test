// src/components/AdminRegionalNav.jsx
import { NavLink } from "react-router-dom";
import "../styles/adminRegionalNav.css";

export default function AdminRegionalNav() {
  return (
    <nav className="admin-regional-nav">
      <NavLink to="/regional" end>Dashboard</NavLink>
      <NavLink to="/regional/usuarios">Usuarios</NavLink>
      <NavLink to="/regional/tickets">Tickets</NavLink>
      <NavLink to="/regional/reportes">Reportes</NavLink>
    </nav>
  );
}
