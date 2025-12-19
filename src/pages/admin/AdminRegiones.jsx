import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import "../../styles/admin.css";

export default function AdminRegiones() {
  const [regiones, setRegiones] = useState([]);
  const [nombre, setNombre] = useState("");

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    const res = await api.get("/admin/regiones");
    setRegiones(res.data.regiones || res.data || []);
  };

  const crear = async () => {
    if (!nombre.trim()) return;
    await api.post("/admin/regiones", { nombre });
    setNombre("");
    cargar();
  };

  const eliminar = async (id) => {
    if (!confirm("Eliminar región?")) return;
    await api.delete(`/admin/regiones/${id}`);
    cargar();
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">Regiones</h1>

      <div className="form-row">
        <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Nueva región" />
        <button className="btn-primary" onClick={crear}>Crear</button>
      </div>

      <table className="activity-table">
        <thead><tr><th>ID</th><th>Nombre</th><th></th></tr></thead>
        <tbody>
          {regiones.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.nombre}</td>
              <td>
                <button className="btn-small" onClick={() => eliminar(r.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
