import { useEffect, useState } from "react";
import api from "../../../api/axiosConfig";
import "../../../styles/admin.css";

export default function ReportesRegionales() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/regional/stats").then(r => setStats(r.data));
  }, []);

  return (
    <div className="admin-dashboard">
      <h1 className="title">Reportes Regionales</h1>
      <pre>{JSON.stringify(stats, null, 2)}</pre>
    </div>
  );
}
