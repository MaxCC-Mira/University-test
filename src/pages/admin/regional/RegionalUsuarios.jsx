import { useEffect, useState } from "react";
import api from "../../../api/axiosConfig";
import "../../../styles/admin.css";

export default function RegionalUsuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const res = await api.get("/regional/usuarios");
      setUsuarios(res.data);
    } catch (err) {
      console.error("Error cargando usuarios regionales:", err);
    }
  };

  const actualizar = async (id, data) => {
    try {
      await api.put(`/regional/usuario/${id}`, data);
      cargarUsuarios();
    } catch (err) {
      alert("No tienes permiso para ese cambio");
      console.error(err);
    }
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar usuario?")) return;

    try {
      await api.delete(`/regional/usuario/${id}`);
      cargarUsuarios();
    } catch (err) {
      alert("No puedes eliminar usuarios de otra región");
      console.error(err);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">Usuarios de Mi Región</h1>

      <table className="activity-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>

              <td>
                <select
                  value={u.rol}
                  onChange={(e) =>
                    actualizar(u.id, { rol: e.target.value })
                  }
                >
                  <option value="comerciante">Comerciante</option>
                  <option value="proveedor">Proveedor</option>
                  <option value="soporte">Soporte</option>
                  <option value="admin_regional">Admin Regional</option>
                </select>
              </td>

              <td>
                <button
                  className="btn-small"
                  onClick={() => eliminar(u.id)}
                >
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

