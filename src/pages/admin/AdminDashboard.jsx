import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import "../../styles/admin.css";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsuarios: 0,
    totalTickets: 0,
    totalRegiones: 0,
    ticketsPendientes: 0,
    ticketsPorEstado: {},
    usuariosPorRol: {},
    actividad: []
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get("/admin/stats");

      // Blindar los valores para que NUNCA sean null ni undefined
      const safe = {
        totalUsuarios: res.data.totalUsuarios ?? 0,
        totalTickets: res.data.totalTickets ?? 0,
        totalRegiones: res.data.totalRegiones ?? 0,
        ticketsPendientes: res.data.ticketsPendientes ?? 0,
        ticketsPorEstado: res.data.ticketsPorEstado ?? {},
        usuariosPorRol: res.data.usuariosPorRol ?? {},
        actividad: res.data.actividad ?? []
      };

      setStats(safe);
    } catch (err) {
      console.error("Error cargando stats:", err);
    }
  };

  return (
    <div className="admin-dashboard">

      <h1 className="title">Panel de Administración General</h1>

      {/* CARDS */}
      <div className="cards">
        <div className="card">
          <h2>{stats.totalUsuarios}</h2>
          <p>Usuarios</p>
        </div>
        <div className="card">
          <h2>{stats.totalTickets}</h2>
          <p>Tickets</p>
        </div>
        <div className="card">
          <h2>{stats.totalRegiones}</h2>
          <p>Regiones</p>
        </div>
        <div className="card">
          <h2>{stats.ticketsPendientes}</h2>
          <p>Pendientes</p>
        </div>
      </div>

      {/* GRÁFICOS */}
      <div className="charts">

        <div className="chart-box">
          <h3>Tickets por Estado</h3>
          <Pie
            data={{
              labels: Object.keys(stats.ticketsPorEstado),
              datasets: [
                {
                  data: Object.values(stats.ticketsPorEstado)
                }
              ]
            }}
          />
        </div>

        <div className="chart-box">
          <h3>Usuarios por Rol</h3>
          <Bar
            data={{
              labels: Object.keys(stats.usuariosPorRol),
              datasets: [
                {
                  label: "Cantidad",
                  data: Object.values(stats.usuariosPorRol)
                }
              ]
            }}
            options={{
              plugins: { legend: { display: false } }
            }}
          />
        </div>

      </div>

      {/* ACTIVIDAD */}
      <div className="activity">
        <h2>Actividad Reciente</h2>

        <table className="activity-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Usuario</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>

          <tbody>
            {stats.actividad.length > 0 ? (
              stats.actividad.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.titulo}</td>
                  <td>{t.usuario}</td>
                  <td>{t.estado}</td>
                  <td>
                    {t.creado_at
                      ? new Date(t.creado_at).toLocaleString()
                      : "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  Sin actividad reciente
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}


