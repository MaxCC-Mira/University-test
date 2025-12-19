import { Link } from "react-router-dom";
import "../styles/page.css";

export default function NotFound() {
  return (
    <section className="page notfound-page">
      <h1>⚠️ Error 404</h1>
      <p>La página que buscas no existe o fue movida.</p>
      <Link to="/" className="btn-primary">Volver al inicio</Link>
    </section>
  );
}
