import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import "../../styles/admin.css";

export default function AdminUsuarios() {

  const [usuarios, setUsuarios] = useState([]);
  const [regiones, setRegiones] = useState([]);

  useEffect(() => {
    cargarUsuarios();
    cargarRegiones();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const res = await api.get("/admin/usuarios");

      // FIX FINAL — USAR EL ESTADO CORRECTO
      setUsuarios(res.data.usuarios || res.data || []);

    } catch (err) {
      console.error("❌ Error cargando usuarios:", err);
      setUsuarios([]);
    }
  };

  const cargarRegiones = async () => {
    try {
      const res = await api.get("/regiones");

      setRegiones(res.data.regiones || []);

    } catch (err) {
      console.error("❌ Error cargando regiones:", err);
      setRegiones([]);
    }
  };

  const actualizar = async (id, campo, valor) => {
    if (!confirm("¿Confirmar cambio?")) return;

    try {
      await api.put(`/admin/usuario/${id}`, { [campo]: valor });
      cargarUsuarios();
    } catch (err) {
      console.error("❌ Error actualizando usuario:", err);
    }
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar usuario?")) return;

    try {
      await api.delete(`/admin/usuario/${id}`);
      cargarUsuarios();
    } catch (err) {
      console.error("❌ Error eliminando usuario:", err);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">Gestión de Usuarios</h1>

      <table className="activity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Región</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre || "—"}</td>
              <td>{u.email || "—"}</td>

              <td>
                <select
                  value={u.rol}
                  onChange={(e) => actualizar(u.id, "rol", e.target.value)}
                >
                  <option value="comerciante">Comerciante</option>
                  <option value="proveedor">Proveedor</option>
                  <option value="soporte">Soporte</option>
                  <option value="admin_regional">Admin Regional</option>
                  <option value="admin_general">Admin General</option>
                </select>
              </td>

              <td>
                <select
                  value={u.region_id || ""}
                  onChange={(e) => actualizar(u.id, "region_id", e.target.value || null)}
                >
                  <option value="">Sin región</option>
                  {regiones.map(r => (
                    <option key={r.id} value={r.id}>{r.nombre}</option>
                  ))}
                </select>
              </td>

              <td>
                <button className="btn-small" onClick={() => eliminar(u.id)}>
                  Eliminar
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}




