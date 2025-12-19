import "../styles/explorar.css";
import { Link } from "react-router-dom";

export default function Explorar() {
  return (
    <section className="explorar page">
      <h2 className="page-title">🌐 Explora Club Almacén</h2>
      <p className="page-subtitle">
        Conoce las secciones principales de nuestra comunidad antes de unirte.
      </p>

      <div className="explorar-grid">
        <div className="explorar-card">
          <h3>📰 Noticias</h3>
          <p>Lee noticias relevantes para comerciantes y pymes locales.</p>
          <Link to="/login" className="btn-primary">Ver más</Link>
        </div>

        <div className="explorar-card">
          <h3>🎁 Beneficios</h3>
          <p>Descubre descuentos, promociones y concursos exclusivos.</p>
          <Link to="/login" className="btn-primary">Acceder</Link>
        </div>

        <div className="explorar-card">
          <h3>👥 Comunidad</h3>
          <p>Comparte experiencias, ofertas y consejos entre colegas.</p>
          <Link to="/login" className="btn-primary">Ingresar</Link>
        </div>

        <div className="explorar-card">
          <h3>🎥 Streaming</h3>
          <p>Participa en charlas y capacitaciones en vivo con expertos.</p>
          <Link to="/login" className="btn-primary">Ver eventos</Link>
        </div>

        <div className="explorar-card">
          <h3>🔗 Enlaces Útiles</h3>
          <p>Accede rápidamente a sitios y servicios esenciales.</p>
          <Link to="/login" className="btn-primary">Ir a enlaces</Link>
        </div>
      </div>

      <div className="cta-explorar">
        <h3>¿Listo para unirte?</h3>
        <div className="cta-buttons">
          <Link to="/register" className="btn-primary">Crear cuenta</Link>
          <Link to="/login" className="btn-secondary">Iniciar sesión</Link>
        </div>
      </div>
    </section>
  );
}
