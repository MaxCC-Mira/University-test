import { useState } from "react";
import "../styles/enlaces.css";

export default function Enlaces() {
  const [enlaces, setEnlaces] = useState([
    {
      id: 1,
      titulo: "Portal de SII (Impuestos Internos)",
      url: "https://www.sii.cl/",
      categoria: "Gobierno",
      icono: "🏛️",
    },
    {
      id: 2,
      titulo: "Capacitaciones del Club",
      url: "https://www.clubalmacen.cl/capacitaciones",
      categoria: "Educación",
      icono: "🎓",
    },
    {
      id: 3,
      titulo: "Solicitud de Soporte Técnico",
      url: "https://www.clubalmacen.cl/soporte",
      categoria: "Soporte",
      icono: "🛠️",
    },
    {
      id: 4,
      titulo: "Descarga Manual del Comerciante",
      url: "#",
      categoria: "Documentos",
      icono: "📘",
    },
  ]);

  const [nuevo, setNuevo] = useState({
    titulo: "",
    url: "",
    categoria: "",
    icono: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nuevo.titulo || !nuevo.url) return alert("Completa al menos título y enlace.");
    const nuevoEnlace = {
      id: Date.now(),
      ...nuevo,
    };
    setEnlaces([nuevoEnlace, ...enlaces]);
    setNuevo({ titulo: "", url: "", categoria: "", icono: "" });
  };

  return (
    <div className="enlaces-page page">
      <h2 className="page-title">🔗 Enlaces Útiles</h2>
      <p className="page-subtitle">
        Accede fácilmente a portales, recursos y documentos importantes para comerciantes.
      </p>

      <form className="enlace-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título del enlace"
          value={nuevo.titulo}
          onChange={(e) => setNuevo({ ...nuevo, titulo: e.target.value })}
        />
        <input
          type="url"
          placeholder="URL completa (https://...)"
          value={nuevo.url}
          onChange={(e) => setNuevo({ ...nuevo, url: e.target.value })}
        />
        <input
          type="text"
          placeholder="Categoría (opcional)"
          value={nuevo.categoria}
          onChange={(e) => setNuevo({ ...nuevo, categoria: e.target.value })}
        />
        <input
          type="text"
          placeholder="Emoji o icono (opcional)"
          value={nuevo.icono}
          onChange={(e) => setNuevo({ ...nuevo, icono: e.target.value })}
        />
        <button type="submit" className="btn-primary">
          Agregar enlace
        </button>
      </form>

      <section className="enlaces-grid">
        {enlaces.map((enlace) => (
          <a
            key={enlace.id}
            href={enlace.url}
            target="_blank"
            rel="noopener noreferrer"
            className="enlace-card"
          >
            <div className="enlace-icon">{enlace.icono || "🔗"}</div>
            <div className="enlace-info">
              <h3>{enlace.titulo}</h3>
              {enlace.categoria && (
                <span className="categoria">{enlace.categoria}</span>
              )}
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}

