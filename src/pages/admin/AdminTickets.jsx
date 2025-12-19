import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import "../../styles/admin.css";

export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    const res = await api.get("/admin/tickets");
    setTickets(res.data);
  };

  const cambiarEstado = async (id, estado) => {
    await api.put(`/ticket/${id}/estado`, { estado });
    cargar();
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">Todos los Tickets</h1>

      <table className="activity-table">
        <thead>
          <tr><th>ID</th><th>Título</th><th>Usuario</th><th>Estado</th><th></th></tr>
        </thead>
        <tbody>
          {tickets.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.titulo}</td>
              <td>{t.usuario}</td>
              <td>{t.estado}</td>
              <td>
                <select value={t.estado} onChange={e => cambiarEstado(t.id, e.target.value)}>
                  <option value="abierto">Abierto</option>
                  <option value="en_proceso">En Proceso</option>
                  <option value="resuelto">Resuelto</option>
                  <option value="cerrado">Cerrado</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
