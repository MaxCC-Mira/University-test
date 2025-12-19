import { useState } from "react";
import "../styles/noticias.css";

export default function Noticias() {
  const categorias = ["Todas", "Locales", "Nacionales", "Comunidad"];
  const [filtro, setFiltro] = useState("Todas");

  const noticias = [
    {
      id: 1,
      titulo: "Nuevo programa de apoyo para almaceneros en Santiago 🏪",
      descripcion:
        "El Ministerio de Economía lanzó un fondo de apoyo para pequeños comercios locales.",
      categoria: "Nacionales",
      imagen:
        "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=60",
      fuente: "La Tercera",
      enlace: "https://www.latercera.com/",
      fecha: "14/10/2025",
    },
    {
      id: 2,
      titulo: "Capacitación gratuita para comerciantes de Valparaíso 🎓",
      descripcion:
        "El Club Almacén organiza una jornada de aprendizaje en marketing y gestión de stock.",
      categoria: "Locales",
      imagen:
        "https://images.unsplash.com/photo-1522205408450-add114ad53fe?auto=format&fit=crop&w=800&q=60",
      fuente: "Club Almacén",
      enlace: "#",
      fecha: "13/10/2025",
    },
    {
      id: 3,
      titulo: "Nueva alianza con proveedores regionales 🤝",
      descripcion:
        "Se integran tres nuevas marcas que ofrecerán descuentos exclusivos a miembros del club.",
      categoria: "Comunidad",
      imagen:
        "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=60",
      fuente: "Club Almacén",
      enlace: "#",
      fecha: "12/10/2025",
    },
    {
      id: 4,
      titulo: "Tendencias del comercio minorista en 2025 📈",
      descripcion:
        "Analistas prevén un crecimiento del 8% en las ventas locales gracias a digitalización.",
      categoria: "Nacionales",
      imagen:
        "https://images.unsplash.com/photo-1581091012184-5c76e3b9f7e5?auto=format&fit=crop&w=800&q=60",
      fuente: "El Mercurio",
      enlace: "https://www.emol.com/",
      fecha: "10/10/2025",
    },
  ];

  const filtradas =
    filtro === "Todas"
      ? noticias
      : noticias.filter((n) => n.categoria === filtro);

  return (
    <div className="noticias-page page">
      <header className="noticias-header">
        <h2>📰 Noticias del Comercio</h2>
        <p>
          Mantente informado con las últimas actualizaciones sobre la comunidad
          de comerciantes.
        </p>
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

      <div className="noticias-grid">
        {filtradas.map((n) => (
          <article key={n.id} className="noticia-card">
            <img src={n.imagen} alt={n.titulo} className="noticia-img" />
            <div className="noticia-content">
              <h3>{n.titulo}</h3>
              <p>{n.descripcion}</p>
              <div className="noticia-meta">
                <span>{n.fecha}</span>
                <span className="fuente">{n.fuente}</span>
              </div>
              <a
                href={n.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="leer-btn"
              >
                Leer más →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

