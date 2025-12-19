// src/App.jsx
import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RequireAuth from "./components/RequireAuth";
import "./styles/global.css";

/* Sub-menus de administración */
import AdminNav from "./components/AdminNav";
import AdminRegionalNav from "./components/AdminRegionalNav";

/* IMPORTS GENERALES */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Perfil from "./pages/Perfil";
import VerifyEmail from "./pages/VerifyEmail";

import Comunidad from "./pages/Comunidad";
import Beneficios from "./pages/Beneficios";
import Noticias from "./pages/Noticias";
import Streaming from "./pages/Streaming";
import Reuniones from "./pages/Reuniones";
import Enlaces from "./pages/Enlaces";
import Explorar from "./pages/Explorar";
import NotFound from "./pages/NotFound";

/* SOPORTE */
import CrearTicket from "./pages/CrearTicket";
import MisTickets from "./pages/MisTickets";
import PanelSoporte from "./pages/PanelSoporte";

/* ADMIN GENERAL */
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminGeneral from "./pages/admin/AdminGeneral";
import AdminUsuarios from "./pages/admin/AdminUsuarios";
import AdminRegiones from "./pages/admin/AdminRegiones";
import AdminTickets from "./pages/admin/AdminTickets";

/* ADMIN REGIONAL */
import RegionalDashboard from "./pages/admin/regional/RegionalDashboard";
import RegionalUsuarios from "./pages/admin/regional/RegionalUsuarios";
import RegionalTickets from "./pages/admin/regional/RegionalTickets";
import ReportesRegionales from "./pages/admin/regional/ReportesRegionales";

/* PROVEEDOR */
import ProveedorDashboard from "./pages/proveedor/ProveedorDashboard";
import ProveedorPublicaciones from "./pages/proveedor/ProveedorPublicaciones";
import CrearPublicacion from "./pages/proveedor/CrearPublicacion";

/* Error Boundary */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24 }}>
          <h2>Algo salió mal</h2>
          <pre>{String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const rolesTodos = [
    "comerciante",
    "proveedor",
    "soporte",
    "admin_regional",
    "admin_general"
  ];

  return (
    <Router>
      <Navbar />
      <main className="main-content">
        <ErrorBoundary>
          <Suspense fallback={<div style={{ padding: 24 }}>Cargando...</div>}>
            <Routes>

              {/* ---------- PÚBLICAS ---------- */}
              <Route path="/" element={<Home />} />
              <Route path="/explorar" element={<Explorar />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register key={window.location.pathname} />} />

              {/* ---------- PERFIL ---------- */}
              <Route
                path="/perfil"
                element={
                  <RequireAuth roles={rolesTodos}>
                    <Perfil />
                  </RequireAuth>
                }
              />

              {/* ---------- SECCIONES COMUNES ---------- */}
              <Route path="/comunidad" element={<RequireAuth roles={rolesTodos}><Comunidad /></RequireAuth>} />
              <Route path="/beneficios" element={<RequireAuth roles={rolesTodos}><Beneficios /></RequireAuth>} />
              <Route path="/noticias" element={<RequireAuth roles={rolesTodos}><Noticias /></RequireAuth>} />
              <Route path="/enlaces" element={<RequireAuth roles={rolesTodos}><Enlaces /></RequireAuth>} />
              <Route path="/streaming" element={<RequireAuth roles={rolesTodos}><Streaming /></RequireAuth>} />
              <Route path="/reuniones" element={<RequireAuth roles={rolesTodos}><Reuniones /></RequireAuth>} />

              {/* ---------- SOPORTE ---------- */}
              <Route path="/soporte/crear" element={<RequireAuth roles={["comerciante","proveedor"]}><CrearTicket /></RequireAuth>} />
              <Route path="/soporte/mis-tickets" element={<RequireAuth roles={["comerciante","proveedor"]}><MisTickets /></RequireAuth>} />
              <Route path="/soporte/panel" element={<RequireAuth roles={["soporte","admin_regional","admin_general"]}><PanelSoporte /></RequireAuth>} />

              {/* ---------- PROVEEDOR ---------- */}
              <Route path="/proveedor" element={<RequireAuth roles={["proveedor"]}><ProveedorDashboard /></RequireAuth>} />
              <Route path="/proveedor/publicaciones" element={<RequireAuth roles={["proveedor"]}><ProveedorPublicaciones /></RequireAuth>} />
              <Route path="/proveedor/crear" element={<RequireAuth roles={["proveedor"]}><CrearPublicacion /></RequireAuth>} />

              {/* ---------- ADMIN GENERAL ---------- */}
              <Route path="/admin" element={<RequireAuth roles={["admin_general"]}><><AdminNav /><AdminDashboard /></></RequireAuth>} />
              <Route path="/admin/general" element={<RequireAuth roles={["admin_general"]}><><AdminNav /><AdminGeneral /></></RequireAuth>} />
              <Route path="/admin/usuarios" element={<RequireAuth roles={["admin_general"]}><><AdminNav /><AdminUsuarios /></></RequireAuth>} />
              <Route path="/admin/regiones" element={<RequireAuth roles={["admin_general"]}><><AdminNav /><AdminRegiones /></></RequireAuth>} />
              <Route path="/admin/tickets" element={<RequireAuth roles={["admin_general"]}><><AdminNav /><AdminTickets /></></RequireAuth>} />

              {/* ---------- ADMIN REGIONAL ---------- */}
              <Route path="/regional" element={<RequireAuth roles={["admin_regional"]}><><AdminRegionalNav /><RegionalDashboard /></></RequireAuth>} />
              <Route path="/regional/usuarios" element={<RequireAuth roles={["admin_regional"]}><><AdminRegionalNav /><RegionalUsuarios /></></RequireAuth>} />
              <Route path="/regional/tickets" element={<RequireAuth roles={["admin_regional"]}><><AdminRegionalNav /><RegionalTickets /></></RequireAuth>} />
              <Route path="/regional/reportes" element={<RequireAuth roles={["admin_regional"]}><><AdminRegionalNav /><ReportesRegionales /></></RequireAuth>} />

              {/* ---------- 404 ---------- */}
              <Route path="*" element={<NotFound />} />
              <Route path="/verificar-email/:token" element={<VerifyEmail />} />
              <Route path="*" element={<NotFound />} />

            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </Router>
  );
}







