import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

export default function ProveedorPublicaciones() {
  const [items, setItems] = useState([]);

  const cargar = async () => {
    const res = await api.get("/proveedor/publicaciones");
    setItems(res.data.publicaciones);
  };

  useEffect(() => { cargar(); }, []);

  const toggle = async (p) => {
    await api.put(`/proveedor/publicaciones/${p.id}`, {
      ...p,
      activo: !p.activo
    });
    cargar();
  };

  return (
    <div className="admin-dashboard">
      <h1 className="title">Mis Publicaciones</h1>

      {items.map(p => (
        <div key={p.id} className="card">
          <h3>{p.titulo}</h3>
          <p>{p.descripcion}</p>
          <p><strong>${p.precio}</strong></p>
          <button onClick={() => toggle(p)}>
            {p.activo ? "Desactivar" : "Activar"}
          </button>
        </div>
      ))}
    </div>
  );
}
