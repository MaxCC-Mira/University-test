// src/components/AdminNav.jsx
import { NavLink } from "react-router-dom";
import "../styles/adminNav.css";

export default function AdminNav() {
  return (
    <nav className="admin-nav">
      <NavLink to="/admin" end>Dashboard</NavLink>
      <NavLink to="/admin/general">Resumen</NavLink>
      <NavLink to="/admin/usuarios">Usuarios</NavLink>
      <NavLink to="/admin/regiones">Regiones</NavLink>
      <NavLink to="/admin/tickets">Tickets</NavLink>
    </nav>
  );
}

