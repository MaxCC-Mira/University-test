import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link className="nav-logo" to="/">
        Club Almacén
      </Link>

      <div className="nav-links">
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? "🌙" : theme === "light" ? "☀️" : "🖥️"}
        </button>

        {!user && (
          <>
            <Link to="/">Inicio</Link>
            <Link to="/explorar">Explorar</Link>
            <Link to="/login">Ingresar</Link>
            <Link to="/register" className="nav-btn">Registrarse</Link>
          </>
        )}

        {user && (
          <>
            <Link to="/">Inicio</Link>
            <Link to="/comunidad">Comunidad</Link>
            <Link to="/beneficios">Beneficios</Link>
            <Link to="/noticias">Noticias</Link>
            <Link to="/enlaces">Enlaces</Link>
            <Link to="/streaming">Streaming</Link>
            <Link to="/reuniones">Reuniones</Link>

            {(user.rol === "comerciante" || user.rol === "proveedor") && (
              <Link to="/soporte/mis-tickets">Mis Tickets</Link>
            )}

            {(user.rol === "soporte" ||
              user.rol === "admin_regional" ||
              user.rol === "admin_general") && (
              <Link to="/soporte/panel">Panel Soporte</Link>
            )}

            {user.rol === "proveedor" && (
              <Link to="/proveedor">Panel Proveedor</Link>
            )}

            {user.rol === "admin_general" && (
              <Link to="/admin">Administración</Link>
            )}

            {user.rol === "admin_regional" && (
              <Link to="/regional">Administración Regional</Link>
            )}

            <Link to="/perfil">Mi Perfil</Link>

            <button className="nav-btn logout" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        )}
      </div>
    </nav>
  );
}














