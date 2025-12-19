// src/pages/MisTickets.jsx
import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "../styles/tickets.css";

export default function MisTickets() {
  const [tickets, setTickets] = useState([]);

  const loadTickets = async () => {
    const res = await api.get("/tickets/mis");
    setTickets(res.data.tickets);
  };

  useEffect(() => {
    loadTickets();
  }, []);

  return (
    <div className="ticket-container">
      <h2>📄 Mis Tickets</h2>

      <div className="tickets-list">
        {tickets.map(t => (
          <div key={t.id} className="ticket-card">
            <h3>{t.titulo}</h3>

            <p className="ticket-descripcion">{t.descripcion}</p>

            <p>
              <strong>Estado:</strong> {t.estado}
            </p>
            <p>
              <strong>Prioridad:</strong> {t.prioridad}
            </p>

            <a className="btn-link" href={`/soporte/panel?ticket=${t.id}`}>
              Ver detalles →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
