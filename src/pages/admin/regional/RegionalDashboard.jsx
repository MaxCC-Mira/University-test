import { useEffect, useState } from "react";
import api from "../../../api/axiosConfig";
import "../../../styles/admin.css";

export default function RegionalDashboard() {
  const [stats, setStats] = useState({ totalUsuarios: 0, totalTickets: 0, actividad: [] });

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    const res = await api.get("/regional/stats");
    setStats(res.data);
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">Panel Regional</h1>

      <div className="cards">
        <div className="card"><h2>{stats.totalUsuarios}</h2><p>Usuarios</p></div>
        <div className="card"><h2>{stats.totalTickets}</h2><p>Tickets</p></div>
      </div>

      <table className="activity-table">
        <thead>
          <tr><th>ID</th><th>Título</th><th>Usuario</th><th>Estado</th></tr>
        </thead>
        <tbody>
          {stats.actividad.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.titulo}</td>
              <td>{t.usuario}</td>
              <td>{t.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
