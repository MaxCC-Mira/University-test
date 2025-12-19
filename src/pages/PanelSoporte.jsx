import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "../styles/tickets.css";

export default function PanelSoporte() {
  const [tickets, setTickets] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detalle, setDetalle] = useState(null);
  const [respuesta, setRespuesta] = useState("");
  const [loading, setLoading] = useState(false);

  // ============================
  // CARGAR TICKETS ASIGNADOS
  // ============================
  const cargarTickets = async () => {
    try {
      const res = await api.get("/soporte/tickets");
      setTickets(res.data.tickets || []);
    } catch (err) {
      console.error("❌ Error cargando tickets soporte:", err);
    }
  };

  // ============================
  // ABRIR TICKET
  // ============================
  const abrirTicket = async (id) => {
    try {
      setSelected(id);
      setLoading(true);

      const res = await api.get(`/tickets/${id}`);
      setDetalle(res.data);
    } catch (err) {
      console.error("❌ Error cargando detalle:", err);
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // RESPONDER TICKET
  // ============================
  const enviarRespuesta = async (e) => {
    e.preventDefault();
    if (!respuesta.trim()) return;

    try {
      await api.post(`/tickets/${selected}/responder`, {
        mensaje: respuesta,
      });

      setRespuesta("");
      abrirTicket(selected);
    } catch (err) {
      console.error("❌ Error enviando respuesta:", err);
    }
  };

  // ============================
  // INIT
  // ============================
  useEffect(() => {
    cargarTickets();
  }, []);

  return (
    <div className="soporte-grid">

      {/* LISTA DE TICKETS */}
      <div className="soporte-lista">
        <h2>🎧 Panel de Soporte</h2>

        {tickets.length === 0 && (
          <p>No tienes tickets asignados.</p>
        )}

        {tickets.map((t) => (
          <div
            key={t.id}
            className={`ticket-card ${selected === t.id ? "active" : ""}`}
            onClick={() => abrirTicket(t.id)}
          >
            <h3>{t.titulo}</h3>
            <p><strong>Estado:</strong> {t.estado}</p>
            <p><strong>Prioridad:</strong> {t.prioridad}</p>
            <p><strong>Usuario:</strong> {t.usuario}</p>
            <p><strong>Región:</strong> {t.region}</p>
          </div>
        ))}
      </div>

      {/* DETALLE DEL TICKET */}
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

              {detalle.respuestas.map((r) => (
                <div key={r.id} className="respuesta">
                  <strong>{r.autor}</strong>
                  <p>{r.mensaje}</p>
                </div>
              ))}
            </div>

            <form className="respuesta-form" onSubmit={enviarRespuesta}>
              <textarea
                value={respuesta}
                onChange={(e) => setRespuesta(e.target.value)}
                placeholder="Responder ticket…"
                required
              />
              <button className="btn-primary">Enviar</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
