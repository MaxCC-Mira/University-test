import { useState } from "react";
import api from "../../api/axiosConfig";
import { useNavigate } from "react-router-dom";

export default function CrearPublicacion() {
  const [form, setForm] = useState({ titulo: "", descripcion: "", precio: "" });
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    await api.post("/proveedor/publicaciones", form);
    nav("/proveedor/publicaciones");
  };

  return (
    <div className="admin-dashboard">
      <h1>Nueva Publicación</h1>

      <form onSubmit={submit}>
        <input placeholder="Título" onChange={e => setForm({...form, titulo:e.target.value})} />
        <textarea placeholder="Descripción" onChange={e => setForm({...form, descripcion:e.target.value})} />
        <input type="number" placeholder="Precio" onChange={e => setForm({...form, precio:e.target.value})} />
        <button className="btn-primary">Publicar</button>
      </form>
    </div>
  );
}
