import { useState } from "react";
import "../styles/beneficios.css";

export default function Beneficios() {
  const categorias = ["Todos", "Descuentos", "Capacitaciones", "Promociones"];
  const [filtro, setFiltro] = useState("Todos");

  const beneficios = [
    {
      id: 1,
      titulo: "10% de descuento en productos lácteos 🧀",
      descripcion: "Beneficio exclusivo para miembros del Club Almacén.",
      categoria: "Descuentos",
      vigente: true,
      hasta: "31/10/2025",
    },
    {
      id: 2,
      titulo: "Capacitación gratuita en marketing digital 💻",
      descripcion: "Aprende estrategias online para hacer crecer tu negocio.",
      categoria: "Capacitaciones",
      vigente: true,
      hasta: "15/11/2025",
    },
    {
      id: 3,
      titulo: "Promoción 2x1 en café molido ☕",
      descripcion: "Oferta válida en locales adheridos.",
      categoria: "Promociones",
      vigente: true,
      hasta: "10/11/2025",
    },
    {
      id: 4,
      titulo: "Taller presencial: control de inventario 📦",
      descripcion: "Mejora la gestión de tus productos y evita pérdidas.",
      categoria: "Capacitaciones",
      vigente: false,
      hasta: "05/09/2025",
    },
  ];

  const filtrados =
    filtro === "Todos"
      ? beneficios
      : beneficios.filter((b) => b.categoria === filtro);

  return (
    <div className="beneficios-page page">
      <header className="beneficios-header">
        <h2>🎁 Beneficios del Club Almacén</h2>
        <p>Descubre promociones, descuentos y capacitaciones pensadas para ti.</p>
      </header>

      <div className="filtro-container">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={`filtro-btn ${filtro === cat ? "activo" : ""}`}
            onClick={() => setFiltro(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="beneficios-grid">
        {filtrados.map((b) => (
          <div key={b.id} className={`beneficio-card ${b.vigente ? "" : "expirado"}`}>
            <h3>{b.titulo}</h3>
            <p>{b.descripcion}</p>
            <span className="categoria">{b.categoria}</span>
            <span className="vigencia">
              {b.vigente ? `Válido hasta ${b.hasta}` : "Expirado"}
            </span>
            {b.vigente ? (
              <button className="btn-aplicar">Aprovechar</button>
            ) : (
              <button className="btn-disabled" disabled>
                No disponible
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

