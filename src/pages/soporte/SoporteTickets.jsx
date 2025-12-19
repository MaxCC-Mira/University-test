import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import "../../styles/admin.css";

export default function SoporteTickets() {
  const [tickets, setTickets] = useState([]);

  const cargar = async () => {
    const res = await api.get("/soporte/tickets");
    setTickets(res.data.tickets);
  };

  useEffect(() => {
    cargar();
  }, []);

  const responder = async (id) => {
    const mensaje = prompt("Respuesta al ticket:");
    if (!mensaje) return;

    await api.post(`/soporte/tickets/${id}/responder`, { mensaje });
    cargar();
  };

  const resolver = async (id) => {
    await api.put(`/soporte/tickets/${id}/estado`, { estado: "resuelto" });
    cargar();
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">🎧 Tickets Asignados</h1>

      <table className="activity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Usuario</th>
            <th>Región</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.titulo}</td>
              <td>{t.usuario}</td>
              <td>{t.region}</td>
              <td>{t.estado}</td>
              <td>
                <button onClick={() => responder(t.id)}>Responder</button>
                <button onClick={() => resolver(t.id)}>Resolver</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
