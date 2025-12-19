// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axiosConfig";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Cargar sesión desde localStorage una vez
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      setToken(storedToken);
      api.defaults.headers.common["Authorization"] = "Bearer " + storedToken;
    }

    setLoading(false);
  }, []);

  // ✅ Cuando cambia el token, sincronizar axios
  useEffect(() => {
    if (token) {
      api.defaults.headers.common["Authorization"] = "Bearer " + token;
    } else {
      delete api.defaults.headers.common["Authorization"];
    }
  }, [token]);

  // ----------------------------------
  // 🔄 REFRESCAR USUARIO DESDE EL SERVIDOR
  // ----------------------------------
  const refreshUser = async () => {
    try {
      const res = await api.get("/auth/me");
      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);
      return res.data;
    } catch (err) {
      console.error("❌ Error refrescando usuario:", err);
    }
  };

  const saveUser = (userData, tokenData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", tokenData);
    setUser(userData);
    setToken(tokenData);
  };

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });

    if (!res.data.ok) {
      return { ok: false, message: res.data.message };
    }

    saveUser(res.data.user, res.data.token);

    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
    setUser(null);
    setToken(null);
  };

  const hasRole = (...roles) => {
    if (!user) return false;
    return roles.includes(user.rol);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        api,
        setUser,
        hasRole,
        refreshUser,  // <-- agregado aquí
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


