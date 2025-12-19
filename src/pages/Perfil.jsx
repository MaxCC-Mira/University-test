import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import "../styles/perfil.css";

export default function Perfil() {
  const { user, api, setUser } = useAuth();

  const [editMode, setEditMode] = useState(false);
  const [file, setFile] = useState(null);
  const [regiones, setRegiones] = useState([]);

  const [perfil, setPerfil] = useState({
    id: user?.id,
    nombre: user?.nombre || "",
    email: user?.email || "",
    telefono: user?.telefono || "",
    direccion: user?.direccion || "",
    region_id: user?.region_id || "",
    foto: user?.foto || null,
  });

  useEffect(() => {
    const cargarRegiones = async () => {
      try {
        const res = await api.get("/regiones"); // ← FIX
        if (res.data.ok) setRegiones(res.data.regiones);
      } catch (err) {
        console.error("Error cargando regiones:", err);
      }
    };
    cargarRegiones();
  }, [api]);

  const handleChange = (e) =>
    setPerfil({ ...perfil, [e.target.name]: e.target.value });

  const handleAvatar = (e) => {
    const f = e.target.files[0];
    if (!f) return;

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(f.type)) return alert("Formato no permitido");

    if (f.size > 5 * 1024 * 1024) return alert("Máx 5MB");

    setFile(f);
    const reader = new FileReader();
    reader.onload = () =>
      setPerfil((p) => ({ ...p, foto: reader.result }));
    reader.readAsDataURL(f);
  };

  const handleSave = async () => {
    try {
      const form = new FormData();
      form.append("nombre", perfil.nombre);
      form.append("telefono", perfil.telefono || "");
      form.append("direccion", perfil.direccion || "");
      form.append("region_id", perfil.region_id || "");
      if (file) form.append("foto", file);

      const res = await api.put("/usuario/update", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.ok) {
        setUser(res.data.usuario);
        localStorage.setItem("user", JSON.stringify(res.data.usuario));
        alert("Perfil actualizado");
        setEditMode(false);
        setFile(null);
      }
    } catch (err) {
      console.error(err);
      alert("Error al actualizar perfil");
    }
  };

  const fotoURL =
    perfil.foto && !perfil.foto.startsWith("data")
      ? `http://localhost:5000${perfil.foto}`
      : perfil.foto ||
        "https://cdn-icons-png.flaticon.com/512/147/147142.png";

  return (
    <div className="perfil-page page">
      <div className="perfil-card fade-in">
        <div className="perfil-header">
          <label className="avatar-wrapper">
            <img src={fotoURL} className="perfil-avatar" alt="avatar" />
            {editMode && (
              <input type="file" accept="image/*" onChange={handleAvatar} />
            )}
          </label>

          <div>
            <h2>{perfil.nombre}</h2>
            <p className="perfil-rol">{(user?.rol || "").toUpperCase()}</p>
          </div>
        </div>

        <div className="perfil-body">
          <label>
            <span>Nombre completo</span>
            {editMode ? (
              <input name="nombre" value={perfil.nombre} onChange={handleChange} />
            ) : (
              <p>{perfil.nombre}</p>
            )}
          </label>

          <label>
            <span>Correo</span>
            <p>{perfil.email}</p>
          </label>

          <label>
            <span>Teléfono</span>
            {editMode ? (
              <input name="telefono" value={perfil.telefono || ""} onChange={handleChange} />
            ) : (
              <p>{perfil.telefono || "No registrado"}</p>
            )}
          </label>

          <label>
            <span>Dirección</span>
            {editMode ? (
              <input name="direccion" value={perfil.direccion || ""} onChange={handleChange} />
            ) : (
              <p>{perfil.direccion || "No registrada"}</p>
            )}
          </label>

          <label>
            <span>Región</span>
            {editMode ? (
              <select name="region_id" value={perfil.region_id || ""} onChange={handleChange}>
                <option value="">Seleccione...</option>
                {regiones.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nombre}
                  </option>
                ))}
              </select>
            ) : (
              <p>
                {regiones.find((r) => r.id === perfil.region_id)?.nombre ||
                  "No asignada"}
              </p>
            )}
          </label>

          <div className="perfil-actions">
            {editMode ? (
              <button className="btn-guardar" onClick={handleSave}>
                💾 Guardar cambios
              </button>
            ) : (
              <button className="btn-editar" onClick={() => setEditMode(true)}>
                ✏️ Editar perfil
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}







