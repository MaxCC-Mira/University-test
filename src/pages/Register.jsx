import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export default function Register() {
  const { api, user } = useAuth();

  // 🚫 Evitar registro si ya está logueado
  if (user) {
    return (
      <div className="auth-container">
        <div className="auth-card fade-in">
          <h2>Sesión activa</h2>
          <p>Cierra sesión para crear una nueva cuenta.</p>
        </div>
      </div>
    );
  }

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("comerciante");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [region_id, setRegion] = useState("");
  const [regiones, setRegiones] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Cargar regiones
  useEffect(() => {
    const cargarRegiones = async () => {
      try {
        const res = await api.get("/regiones");
        if (res.data.ok) setRegiones(res.data.regiones);
      } catch (err) {
        console.error(err);
        setMessage("❌ Error al cargar regiones");
      }
    };
    cargarRegiones();
  }, [api]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await api.post("/auth/register", {
        nombre,
        email,
        password,
        rol,
        telefono,
        direccion,
        region_id: region_id || null
      });

      if (!res.data.ok) {
        setMessage("❌ " + res.data.message);
        return;
      }

      setMessage(
        "✅ Cuenta creada. Revisa tu correo para verificar tu cuenta."
      );

      // reset
      setNombre("");
      setEmail("");
      setPassword("");
      setTelefono("");
      setDireccion("");
      setRegion("");
      setRol("comerciante");

    } catch (err) {
      console.error(err);
      setMessage("❌ Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in">
        <h2>📝 Crear Cuenta</h2>

        <form onSubmit={handleSubmit} autoComplete="off">
          <label>Nombre completo</label>
          <input value={nombre} onChange={e => setNombre(e.target.value)} required />

          <label>Correo</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />

          <label>Contraseña</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />

          <label>Teléfono</label>
          <input value={telefono} onChange={e => setTelefono(e.target.value)} />

          <label>Dirección</label>
          <input value={direccion} onChange={e => setDireccion(e.target.value)} />

          <label>Región</label>
          <select value={region_id} onChange={e => setRegion(e.target.value)}>
            <option value="">Seleccione...</option>
            {regiones.map(r => (
              <option key={r.id} value={r.id}>{r.nombre}</option>
            ))}
          </select>

          <label>Rol</label>
          <select value={rol} onChange={e => setRol(e.target.value)}>
            <option value="comerciante">Comerciante</option>
            <option value="proveedor">Proveedor</option>
          </select>

          {message && <p className="info-msg">{message}</p>}

          <button className="btn-primary full" disabled={loading}>
            {loading ? "Creando cuenta..." : "Registrarse"}
          </button>
        </form>

        <p className="auth-footer">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}












