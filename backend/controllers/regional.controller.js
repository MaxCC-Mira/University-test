  // backend/controllers/regional.controller.js
  import { db } from "../db.js";

  export const regionalStats = async (req, res) => {
    try {
      const regionId = req.user.region_id;
      if (!regionId) return res.status(400).json({ ok: false, message: "Administrador regional sin región asignada" });

      const [[{ totalUsuarios }]] = await db.query("SELECT COUNT(*) AS totalUsuarios FROM usuarios WHERE region_id = ?", [regionId]);
      const [[{ totalTickets }]] = await db.query("SELECT COUNT(*) AS totalTickets FROM tickets WHERE region_id = ?", [regionId]);
      const [[{ pendientes }]] = await db.query("SELECT COUNT(*) AS pendientes FROM tickets WHERE region_id = ? AND estado IN ('abierto','en_proceso')", [regionId]);

      const [ticketsEstado] = await db.query("SELECT estado, COUNT(*) AS cantidad FROM tickets WHERE region_id = ? GROUP BY estado", [regionId]);
      const ticketsPorEstado = {};
      ticketsEstado.forEach(r => (ticketsPorEstado[r.estado] = r.cantidad));

      const [usuariosRol] = await db.query("SELECT rol, COUNT(*) AS cantidad FROM usuarios WHERE region_id = ? GROUP BY rol", [regionId]);
      const usuariosPorRol = {};
      usuariosRol.forEach(r => (usuariosPorRol[r.rol] = r.cantidad));

      const [actividad] = await db.query(
        `SELECT t.id, t.titulo, u.nombre AS usuario, t.estado, t.creado_at
        FROM tickets t
        LEFT JOIN usuarios u ON u.id = t.usuario_id
        WHERE t.region_id = ?
        ORDER BY t.creado_at DESC LIMIT 10`,
        [regionId]
      );

      res.json({
        totalUsuarios,
        totalTickets,
        ticketsPendientes: pendientes,
        ticketsPorEstado,
        usuariosPorRol,
        actividad
      });
    } catch (err) {
      console.error("REGIONAL STATS ERROR:", err);
      res.status(500).json({ ok: false, message: "Error estadisticas regionales" });
    }
  };

  export const regionalUsers = async (req, res) => {
    try {
      const regionId = req.user.region_id;
      if (!regionId) return res.status(400).json({ ok: false, message: "No tiene región asignada" });

      const [rows] = await db.query(
        `SELECT u.id, u.nombre, u.email, u.rol, u.region_id, r.nombre AS region_nombre
        FROM usuarios u
        LEFT JOIN regiones r ON r.id = u.region_id
        WHERE u.region_id = ?
        ORDER BY u.id DESC`,
        [regionId]
      );

      res.json(rows);
    } catch (err) {
      console.error("REGIONAL USERS ERROR:", err);
      res.status(500).json({ ok: false, message: "Error listando usuarios regionales" });
    }
  };



