import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosConfig";
import "../../styles/proveedor.css";

export default function ProveedorDashboard() {
  const { user } = useAuth();

  const [publicaciones, setPublicaciones] = useState([]);
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    activo: true,
  });

  const [loading, setLoading] = useState(false);

  // ============================
  // CARGAR PUBLICACIONES
  // ============================
  const cargar = async () => {
    try {
      const res = await api.get("/proveedor/publicaciones");
      setPublicaciones(res.data.publicaciones || []);
    } catch (err) {
      console.error("Error cargando publicaciones", err);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  // ============================
  // FORM HANDLERS
  // ============================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const crearPublicacion = async (e) => {
    e.preventDefault();
    if (!form.titulo || !form.descripcion) return;

    try {
      setLoading(true);
      await api.post("/proveedor/publicaciones", form);
      setForm({ titulo: "", descripcion: "", activo: true });
      cargar();
    } catch (err) {
      console.error("Error creando publicación", err);
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // TOGGLE ACTIVO
  // ============================
  const toggleEstado = async (id, activo) => {
    try {
      await api.put(`/proveedor/publicaciones/${id}`, { activo: !activo });
      cargar();
    } catch (err) {
      console.error("Error cambiando estado", err);
    }
  };

  return (
    <div className="proveedor-container">

      {/* HEADER */}
      <div className="proveedor-header">
        <h1>📦 Panel del Proveedor</h1>
        <p>Bienvenido, <strong>{user?.nombre}</strong></p>
      </div>

      {/* CREAR PUBLICACIÓN */}
      <div className="proveedor-card">
        <h2>➕ Nueva Promoción</h2>

        <form onSubmit={crearPublicacion} className="proveedor-form">
          <input
            type="text"
            name="titulo"
            placeholder="Título"
            value={form.titulo}
            onChange={handleChange}
          />

          <textarea
            name="descripcion"
            placeholder="Descripción"
            value={form.descripcion}
            onChange={handleChange}
          />

          <label className="checkbox">
            <input
              type="checkbox"
              name="activo"
              checked={form.activo}
              onChange={handleChange}
            />
            Publicar inmediatamente
          </label>

          <button className="btn-primary" disabled={loading}>
            {loading ? "Publicando..." : "Crear"}
          </button>
        </form>
      </div>

      {/* LISTADO */}
      <div className="proveedor-card">
        <h2>📋 Mis Publicaciones</h2>

        {publicaciones.length === 0 && (
          <p>No tienes publicaciones aún.</p>
        )}

        <div className="proveedor-lista">
          {publicaciones.map((p) => (
            <div key={p.id} className="proveedor-item">
              <div>
                <h3>{p.titulo}</h3>
                <p>{p.descripcion}</p>
                <span className={`estado ${p.activo ? "activo" : "inactivo"}`}>
                  {p.activo ? "Activo" : "Inactivo"}
                </span>
              </div>

              <button
                className="btn-secondary"
                onClick={() => toggleEstado(p.id, p.activo)}
              >
                {p.activo ? "Desactivar" : "Activar"}
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

