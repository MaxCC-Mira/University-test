import { useState } from "react";
import "../styles/streaming.css";

export default function Streaming() {
  const [chatMessages, setChatMessages] = useState([
    { id: 1, autor: "Moderador", texto: "¡Bienvenidos al evento en vivo! 🎥" },
    { id: 2, autor: "Carolina", texto: "¡Hola a todos! 👋" },
  ]);
  const [mensaje, setMensaje] = useState("");
  const [videoActivo, setVideoActivo] = useState("dQw4w9WgXcQ");

  const transmisiones = [
    {
      id: "dQw4w9WgXcQ",
      titulo: "Capacitación en gestión de inventario",
      fecha: "15/10/2025",
      tipo: "En vivo",
    },
    {
      id: "3fumBcKC6RE",
      titulo: "Conferencia: Estrategias para atraer nuevos clientes",
      fecha: "10/10/2025",
      tipo: "Grabado",
    },
    {
      id: "aqz-KE-bpKQ",
      titulo: "Presentación de beneficios del Club Almacén",
      fecha: "05/10/2025",
      tipo: "Grabado",
    },
  ];

  const handleEnviarMensaje = (e) => {
    e.preventDefault();
    if (!mensaje.trim()) return;
    const nuevo = {
      id: Date.now(),
      autor: "Tú",
      texto: mensaje,
    };
    setChatMessages([...chatMessages, nuevo]);
    setMensaje("");
  };

  return (
    <div className="streaming-page page">
      <h2 className="page-title">📡 Sala de Streaming</h2>
      <p className="page-subtitle">
        Participa en eventos, conferencias y capacitaciones del Club Almacén.
      </p>

      <div className="stream-layout">
        {/* Player principal */}
        <div className="stream-player">
          <div className="embed-container">
            <iframe
              src={`https://www.youtube.com/embed/${videoActivo}`}
              title="Transmisión en vivo"
              allowFullScreen
            ></iframe>
          </div>
          <h3 className="video-title">
            {
              transmisiones.find((v) => v.id === videoActivo)?.titulo ||
              "Transmisión actual"
            }
          </h3>
        </div>

        {/* Chat lateral */}
        <div className="chat-box">
          <h4>💬 Chat en vivo</h4>
          <div className="chat-messages">
            {chatMessages.map((m) => (
              <div key={m.id} className="chat-message">
                <strong>{m.autor}:</strong> {m.texto}
              </div>
            ))}
          </div>
          <form onSubmit={handleEnviarMensaje} className="chat-form">
            <input
              type="text"
              value={mensaje}
              placeholder="Escribe un mensaje..."
              onChange={(e) => setMensaje(e.target.value)}
            />
            <button type="submit">➤</button>
          </form>
        </div>
      </div>

      {/* Transmisiones anteriores */}
      <section className="past-streams">
        <h3>🎞️ Otras transmisiones</h3>
        <div className="stream-grid">
          {transmisiones.map((v) => (
            <div
              key={v.id}
              className={`stream-card ${
                videoActivo === v.id ? "activo" : ""
              }`}
              onClick={() => setVideoActivo(v.id)}
            >
              <div className="thumb">
                <img
                  src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`}
                  alt={v.titulo}
                />
              </div>
              <div className="info">
                <h4>{v.titulo}</h4>
                <span>{v.fecha}</span>
                <span
                  className={`tag ${
                    v.tipo === "En vivo" ? "live" : "recorded"
                  }`}
                >
                  {v.tipo}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

