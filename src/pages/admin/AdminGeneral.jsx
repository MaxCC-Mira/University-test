import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import "../../styles/admin.css";

export default function AdminGeneral() {
  const [adminData, setAdminData] = useState({
    totalUsuarios: 0,
    totalTickets: 0,
    totalRegiones: 0,
    soportes: 0,
    comerciantes: 0,
    proveedores: 0,
  });

  useEffect(() => {
    cargarResumen();
  }, []);

  const cargarResumen = async () => {
    try {
      const res = await api.get("/admin/general");
      setAdminData(res.data);
    } catch (error) {
      console.error("Error cargando resumen general:", error);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">Panel General de Administración</h1>

      {/* TARJETAS */}
      <div className="cards">
        <div className="card">
          <h2>{adminData.totalUsuarios}</h2>
          <p>Total de Usuarios</p>
        </div>

        <div className="card">
          <h2>{adminData.totalTickets}</h2>
          <p>Total de Tickets</p>
        </div>

        <div className="card">
          <h2>{adminData.totalRegiones}</h2>
          <p>Total de Regiones</p>
        </div>

        <div className="card">
          <h2>{adminData.soportes}</h2>
          <p>Soportes Activos</p>
        </div>

        <div className="card">
          <h2>{adminData.comerciantes}</h2>
          <p>Comerciantes</p>
        </div>

        <div className="card">
          <h2>{adminData.proveedores}</h2>
          <p>Proveedores</p>
        </div>
      </div>

      {/* ACCIONES RÁPIDAS */}
      <div className="admin-actions">
        <h2>Acciones Rápidas</h2>

        <div className="admin-actions-grid">
          <button onClick={() => window.location.href = "/admin/usuarios"}>
            Gestionar Usuarios
          </button>

          <button onClick={() => window.location.href = "/admin/tickets"}>
            Gestionar Tickets
          </button>

          <button onClick={() => window.location.href = "/admin/regiones"}>
            Administrar Regiones
          </button>

          <button onClick={() => window.location.href = "/regional"}>
            Ver Panel Regional
          </button>
        </div>
      </div>
    </div>
  );
}
