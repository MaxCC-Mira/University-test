// src/pages/CrearTicket.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosConfig";
import "../styles/tickets.css";

export default function CrearTicket() {
  const { user } = useAuth();

  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    prioridad: "media"
  });

  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/tickets", form);

      alert("Ticket creado correctamente (ID: " + res.data.ticket_id + ")");

      setForm({
        titulo: "",
        descripcion: "",
        prioridad: "media"
      });
    } catch (err) {
      console.error(err);
      alert("Error al crear el ticket");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ticket-container">
      <h2>📩 Crear Ticket de Soporte</h2>

      <p className="ticket-region">
        Región asignada: <strong>{user?.region_nombre || "Asignada por sistema"}</strong>
      </p>

      <form className="ticket-form" onSubmit={handleSubmit}>
        <label>Título</label>
        <input
          type="text"
          name="titulo"
          value={form.titulo}
          onChange={handleChange}
          required
        />

        <label>Descripción</label>
        <textarea
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          required
        />

        <label>Prioridad</label>
        <select
          name="prioridad"
          value={form.prioridad}
          onChange={handleChange}
        >
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>

        <button className="btn-primary" disabled={loading}>
          {loading ? "Creando..." : "Crear Ticket"}
        </button>
      </form>
    </div>
  );
}

