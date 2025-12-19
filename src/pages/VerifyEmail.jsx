import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axiosConfig";

export default function VerifyEmail() {
  const { token } = useParams();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    api.get(`/auth/verify/${token}`)
      .then(() => setStatus("ok"))
      .catch(() => setStatus("error"));
  }, [token]);

  if (status === "loading") return <p>Verificando...</p>;

  return (
    <div className="auth-container">
      <div className="auth-card">
        {status === "ok" ? (
          <>
            <h2>✅ Cuenta verificada</h2>
            <Link to="/login">Iniciar sesión</Link>
          </>
        ) : (
          <h2>❌ Enlace inválido o expirado</h2>
        )}
      </div>
    </div>
  );
}

