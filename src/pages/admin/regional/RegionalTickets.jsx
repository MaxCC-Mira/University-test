import { useEffect, useState } from "react";
import api from "../../../api/axiosConfig";
import "../../../styles/admin.css";

export default function RegionalTickets() {
  const [tickets, setTickets] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detalle, setDetalle] = useState(null);
  const [respuesta, setRespuesta] = useState("");
  const [loading, setLoading] = useState(false);

  // ============================
  // CARGAR TICKETS REGIÓN
  // ============================
  const cargar = async () => {
    const res = await api.get("/tickets");
    setTickets(res.data.tickets || []);
  };

  useEffect(() => { cargar(); }, []);

  // ============================
  // ABRIR TICKET
  // ============================
  const abrir = async (id) => {
    try {
      setSelected(id);
      setLoading(true);
      const res = await api.get(`/tickets/${id}`);
      setDetalle(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // CAMBIAR ESTADO
  // ============================
  const cambiarEstado = async (id, estado) => {
    await api.put(`/tickets/${id}/estado`, { estado });
    cargar();
    if (selected === id) abrir(id);
  };

  // ============================
  // RESPONDER
  // ============================
  const responder = async (e) => {
    e.preventDefault();
    if (!respuesta.trim()) return;

    await api.post(`/tickets/${selected}/responder`, { mensaje: respuesta });
    setRespuesta("");
    abrir(selected);
  };

  return (
    <div className="admin-dashboard soporte-grid">

      {/* LISTA */}
      <div className="soporte-lista">
        <h1 className="title">Tickets Región</h1>

        {tickets.length === 0 && <p>No hay tickets.</p>}

        {tickets.map(t => (
          <div
            key={t.id}
            className={`ticket-card ${selected === t.id ? "active" : ""}`}
            onClick={() => abrir(t.id)}
          >
            <h3>{t.titulo}</h3>
            <p><strong>Usuario:</strong> {t.usuario}</p>
            <p><strong>Prioridad:</strong> {t.prioridad}</p>
            <p><strong>Estado:</strong> {t.estado}</p>

            <select
              value={t.estado}
              onChange={e => cambiarEstado(t.id, e.target.value)}
            >
              <option value="abierto">Abierto</option>
              <option value="en_proceso">En Proceso</option>
              <option value="resuelto">Resuelto</option>
              <option value="cerrado">Cerrado</option>
            </select>
          </div>
        ))}
      </div>

      {/* DETALLE */}
      <div className="soporte-detalle">
        {!detalle ? (
          <p>Seleccione un ticket</p>
        ) : loading ? (
          <p>Cargando...</p>
        ) : (
          <>
            <h3>{detalle.ticket.titulo}</h3>
            <p>{detalle.ticket.descripcion}</p>

            <p><strong>Prioridad:</strong> {detalle.ticket.prioridad}</p>
            <p><strong>Estado:</strong> {detalle.ticket.estado}</p>

            <h4>Respuestas</h4>

            <div className="respuestas-box">
              {detalle.respuestas.length === 0 && (
                <p>No hay respuestas aún.</p>
              )}

              {detalle.respuestas.map(r => (
                <div key={r.id} className="respuesta">
                  <strong>{r.autor}</strong>
                  <p>{r.mensaje}</p>
                </div>
              ))}
            </div>

            <form className="respuesta-form" onSubmit={responder}>
              <textarea
                value={respuesta}
                onChange={e => setRespuesta(e.target.value)}
                placeholder="Responder ticket…"
                required
              />
              <button className="btn-primary">Responder</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

