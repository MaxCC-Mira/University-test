import "../styles/page-sections.css";
import "../styles/comunidad.css";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosConfig";

export default function Comunidad() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [texto, setTexto] = useState("");
  const [link, setLink] = useState("");

  const cargar = async () => {
    const res = await api.get("/comunidad");
    setPosts(res.data.posts);
  };

  useEffect(() => { cargar(); }, []);

  const publicar = async e => {
    e.preventDefault();
    await api.post("/comunidad", { texto, link });
    setTexto(""); setLink("");
    cargar();
  };

  const reaccionar = async (id, tipo) => {
    await api.post(`/comunidad/${id}/reaccion`, { tipo });
    cargar();
  };

  const comentar = async (id, texto) => {
    await api.post(`/comunidad/${id}/comentario`, { texto });
    cargar();
  };

  return (
    <div className="page comunidad">
      <h2>👥 Comunidad</h2>

      {["comerciante","proveedor"].includes(user?.rol) && (
        <form onSubmit={publicar} className="post-form">
          <textarea value={texto} onChange={e=>setTexto(e.target.value)} />
          <input value={link} onChange={e=>setLink(e.target.value)} />
          <button className="btn-primary">Publicar</button>
        </form>
      )}

      <div className="post-list">
        {posts.map(p => (
          <div key={p.id} className={`post-card ${p.tipo}`}>
            <h4>{p.autor}</h4>
            <p>{p.texto}</p>

            {p.link && <a href={p.link} target="_blank">{p.link}</a>}

            <button onClick={()=>reaccionar(p.id,"like")}>👍 {p.likes}</button>
            <button onClick={()=>reaccionar(p.id,"love")}>❤️ {p.loves}</button>

            <div className="comments">
              {p.comments.map(c=>(
                <div key={c.id}><strong>{c.autor}:</strong> {c.texto}</div>
              ))}

              {user && (
                <CommentForm onSubmit={text=>comentar(p.id,text)} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommentForm({ onSubmit }) {
  const [text,setText]=useState("");
  return (
    <form onSubmit={e=>{e.preventDefault();onSubmit(text);setText("");}}>
      <input value={text} onChange={e=>setText(e.target.value)} />
      <button>➤</button>
    </form>
  );
}



