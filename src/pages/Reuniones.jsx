import { useState } from "react";
import "../styles/reuniones.css";

export default function Reuniones() {
  const [reuniones, setReuniones] = useState([
    {
      id: 1,
      titulo: "Reunión con Soporte Técnico",
      fecha: "2025-10-18",
      hora: "10:00",
      estado: "Pendiente",
      descripcion: "Revisión de sistema POS y conexión a servidor.",
    },
    {
      id: 2,
      titulo: "Capacitación: Ventas Efectivas",
      fecha: "2025-10-10",
      hora: "15:30",
      estado: "Completada",
      descripcion: "Taller sobre cómo aumentar las ventas en tu negocio.",
    },
  ]);

  const [form, setForm] = useState({
    titulo: "",
    fecha: "",
    hora: "",
    descripcion: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titulo || !form.fecha || !form.hora) return alert("Completa todos los campos.");
    const nueva = {
      id: Date.now(),
      ...form,
      estado: "Pendiente",
    };
    setReuniones([nueva, ...reuniones]);
    setForm({ titulo: "", fecha: "", hora: "", descripcion: "" });
  };

  const cambiarEstado = (id, nuevoEstado) => {
    setReuniones(
      reuniones.map((r) =>
        r.id === id ? { ...r, estado: nuevoEstado } : r
      )
    );
  };

  return (
    <div className="reuniones-page page">
      <h2 className="page-title">📅 Reuniones</h2>
      <p className="page-subtitle">
        Gestiona tus reuniones y capacitaciones con el equipo del Club Almacén.
      </p>

      {/* Formulario para crear reunión */}
      <form className="reunion-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título de la reunión"
          value={form.titulo}
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
        />
        <input
          type="date"
          value={form.fecha}
          onChange={(e) => setForm({ ...form, fecha: e.target.value })}
        />
        <input
          type="time"
          value={form.hora}
          onChange={(e) => setForm({ ...form, hora: e.target.value })}
        />
        <textarea
          placeholder="Descripción (opcional)"
          value={form.descripcion}
          onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
        />
        <button type="submit" className="btn-primary">
          Agendar reunión
        </button>
      </form>

      {/* Lista de reuniones */}
      <section className="reuniones-lista">
        {reuniones.length === 0 ? (
          <p className="no-reuniones">No hay reuniones registradas.</p>
        ) : (
          reuniones.map((r) => (
            <div key={r.id} className={`reunion-card ${r.estado.toLowerCase()}`}>
              <div className="reunion-header">
                <h3>{r.titulo}</h3>
                <span className={`estado ${r.estado.toLowerCase()}`}>
                  {r.estado}
                </span>
              </div>
              <p>
                📅 {r.fecha} — 🕒 {r.hora}
              </p>
              {r.descripcion && <p className="desc">{r.descripcion}</p>}
              <div className="acciones">
                {r.estado === "Pendiente" && (
                  <>
                    <button
                      onClick={() => cambiarEstado(r.id, "Completada")}
                      className="btn-small complete"
                    >
                      Marcar completada
                    </button>
                    <button
                      onClick={() => cambiarEstado(r.id, "Cancelada")}
                      className="btn-small cancel"
                    >
                      Cancelar
                    </button>
                  </>
                )}
                {r.estado === "Cancelada" && (
                  <button
                    onClick={() => cambiarEstado(r.id, "Pendiente")}
                    className="btn-small restore"
                  >
                    Reagendar
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

