// src/pages/Home.jsx
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/home.css";

export default function Home() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Buenos días");
    else if (hour < 19) setGreeting("Buenas tardes");
    else setGreeting("Buenas noches");
  }, []);

  const is = (roles) => user && roles.includes(user.rol);

  // -------------------------------------------------------
  //     HOME PARA VISITANTES (NO REGISTRADOS)
  // -------------------------------------------------------
  if (!user) {
    return (
      <div className="home-public">
        <header className="home-hero">
          <h1>Bienvenido al Club Almacén 🤝</h1>
          <p>
            La comunidad digital que conecta <strong>almaceneros</strong>,
            <strong> proveedores</strong> y <strong>especialistas</strong> en un solo lugar.
          </p>

          <div className="home-actions">
            <Link className="btn-primary" to="/register">Crear Cuenta</Link>
            <Link className="btn-secondary" to="/login">Iniciar Sesión</Link>
          </div>
        </header>

        <section className="public-benefits">
          <h2>¿Qué es Club Almacén?</h2>
          <p>
            Plataforma diseñada para apoyar a pequeños comercios con herramientas,
            noticias, oportunidades de proveedores, capacitaciones y soporte técnico.
          </p>

          <div className="benefit-grid">
            <div className="benefit-card">
              <h3>📢 Noticias y Actualizaciones</h3>
              <p>Infórmate sobre tendencias y oportunidades del rubro.</p>
            </div>

            <div className="benefit-card">
              <h3>🎁 Beneficios Exclusivos</h3>
              <p>Descuentos, convenios y alianzas con proveedores oficiales.</p>
            </div>

            <div className="benefit-card">
              <h3>🛠️ Soporte Profesional</h3>
              <p>Un equipo listo para ayudarte con problemas técnicos.</p>
            </div>
          </div>

          <div className="explore-box">
            <p>¿Quieres conocer más antes de registrarte?</p>
            <Link to="/explorar" className="btn-outline">Explorar plataforma</Link>
          </div>
        </section>
      </div>
    );
  }

  // -------------------------------------------------------
  //     HOME PARA USUARIOS REGISTRADOS (SEGÚN ROL)
  // -------------------------------------------------------
  return (
    <div className="home-page">
      <header className="home-header">
        <h2>
          {greeting}, {user.nombre} 👋
        </h2>
        <p>Bienvenido(a) nuevamente al Club Almacén</p>
      </header>

      <section className="home-grid">

        {/* Noticias */}
        <div className="home-card highlight">
          <h3>📰 Últimas Noticias</h3>
          <ul>
            <li><strong>Nuevo convenio</strong> con proveedores de bebidas 🍻</li>
            <li>Actualización importante de la app móvil 📱</li>
            <li>Capacitación este mes 🧾</li>
          </ul>
          <Link to="/noticias" className="btn-link">Ver más</Link>
        </div>

        {/* Beneficios (comerciante + proveedor) */}
        {is(["comerciante", "proveedor"]) && (
          <div className="home-card">
            <h3>🎁 Beneficios Destacados</h3>
            <ul>
              <li>10% en productos seleccionados 🧀</li>
              <li>Asesoría contable gratuita 📊</li>
            </ul>
            <Link to="/beneficios" className="btn-link">Explorar</Link>
          </div>
        )}

        {/* Soporte (todos los roles excepto visitantes) */}
        {is(["comerciante", "proveedor", "soporte", "admin_regional", "admin_general"]) && (
          <div className="home-card">
            <h3>🔧 Soporte</h3>
            {is(["comerciante", "proveedor"]) && (
              <>
                <p>Tienes problemas o consultas?</p>
                <Link to="/soporte/crear" className="btn-link">Crear Ticket</Link>
                <Link to="/soporte/mis-tickets" className="btn-link">Mis Tickets</Link>
              </>
            )}

            {is(["soporte", "admin_regional", "admin_general"]) && (
              <>
                <p>Acceso al panel de soporte</p>
                <Link to="/soporte/panel" className="btn-link">Ir al Panel</Link>
              </>
            )}
          </div>
        )}

        {/* Reuniones (todos menos soporte solamente) */}
        {is(["comerciante", "proveedor", "admin_regional", "admin_general"]) && (
          <div className="home-card">
            <h3>📅 Próximas Reuniones</h3>
            <ul>
              <li>“Estrategias de Ventas 2025” – 20/10</li>
              <li>“Conectando Comerciantes” – 05/11</li>
            </ul>
            <Link to="/reuniones" className="btn-link">Ver Agenda</Link>
          </div>
        )}
      </section>

      {/* ENLACES RÁPIDOS */}
      <section className="home-extra">
        <h3>🌐 Enlaces Rápidos</h3>

        <div className="quick-links">

          {is(["comerciante"]) && (
            <Link to="/comunidad">👥 Comunidad</Link>
          )}

          {is(["comerciante", "proveedor"]) && (
            <>
              <Link to="/streaming">📺 Streaming</Link>
              <Link to="/enlaces">🔗 Enlaces Útiles</Link>
            </>
          )}

          <Link to="/perfil">👤 Mi Perfil</Link>

        </div>
      </section>
    </div>
  );
}



