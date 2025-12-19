import { db } from "../db.js";

/* =========================
   DASHBOARD STATS
========================= */
export const adminStats = async (req, res) => {
  try {
    const [[{ totalUsuarios }]] = await db.query("SELECT COUNT(*) totalUsuarios FROM usuarios");
    const [[{ totalTickets }]] = await db.query("SELECT COUNT(*) totalTickets FROM tickets");
    const [[{ totalRegiones }]] = await db.query("SELECT COUNT(*) totalRegiones FROM regiones");

    const [[{ pendientes }]] = await db.query(`
      SELECT COUNT(*) pendientes
      FROM tickets
      WHERE estado IN ('abierto','en_proceso')
    `);

    const [ticketsEstado] = await db.query(`
      SELECT estado, COUNT(*) cantidad
      FROM tickets
      GROUP BY estado
    `);

    const ticketsPorEstado = {};
    ticketsEstado.forEach(r => ticketsPorEstado[r.estado] = r.cantidad);

    const [usuariosRol] = await db.query(`
      SELECT r.nombre rol, COUNT(*) cantidad
      FROM usuarios u
      JOIN roles r ON r.id = u.rol_id
      GROUP BY r.nombre
    `);

    const usuariosPorRol = {};
    usuariosRol.forEach(r => usuariosPorRol[r.rol] = r.cantidad);

    const [actividad] = await db.query(`
      SELECT t.id, t.titulo, u.nombre usuario, t.estado, t.creado_at
      FROM tickets t
      LEFT JOIN usuarios u ON u.id = t.usuario_id
      ORDER BY t.creado_at DESC
      LIMIT 15
    `);

    res.json({
      totalUsuarios,
      totalTickets,
      totalRegiones,
      ticketsPendientes: pendientes,
      ticketsPorEstado,
      usuariosPorRol,
      actividad
    });

  } catch (err) {
    console.error("ADMIN STATS:", err);
    res.status(500).json({ ok: false });
  }
};

/* =========================
   PANEL GENERAL
========================= */
export const adminGeneral = async (req, res) => {
  try {
    const [[{ totalUsuarios }]] = await db.query("SELECT COUNT(*) totalUsuarios FROM usuarios");
    const [[{ totalTickets }]] = await db.query("SELECT COUNT(*) totalTickets FROM tickets");
    const [[{ totalRegiones }]] = await db.query("SELECT COUNT(*) totalRegiones FROM regiones");

    const [roles] = await db.query(`
      SELECT r.nombre, COUNT(*) cantidad
      FROM usuarios u
      JOIN roles r ON r.id = u.rol_id
      GROUP BY r.nombre
    `);

    const map = {};
    roles.forEach(r => map[r.nombre] = r.cantidad);

    res.json({
      totalUsuarios,
      totalTickets,
      totalRegiones,
      soportes: map.soporte || 0,
      comerciantes: map.comerciante || 0,
      proveedores: map.proveedor || 0
    });

  } catch (err) {
    console.error("ADMIN GENERAL:", err);
    res.status(500).json({ ok: false });
  }
};

/* =========================
   LISTAR TICKETS
========================= */
export const adminListTickets = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, u.nombre usuario, r.nombre region
      FROM tickets t
      LEFT JOIN usuarios u ON u.id = t.usuario_id
      LEFT JOIN regiones r ON r.id = t.region_id
      ORDER BY t.creado_at DESC
    `);

    res.json(rows);

  } catch (err) {
    console.error("ADMIN TICKETS:", err);
    res.status(500).json({ ok: false });
  }
};

/* =========================
   LISTAR USUARIOS
========================= */
export const adminListUsuarios = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT u.id, u.nombre, u.email, u.region_id,
             r.nombre AS rol
      FROM usuarios u
      JOIN roles r ON r.id = u.rol_id
      ORDER BY u.id DESC
    `);

    res.json({ usuarios: rows });

  } catch (err) {
    console.error("ADMIN USUARIOS:", err);
    res.status(500).json({ ok: false });
  }
};

/* =========================
   UPDATE USUARIO
========================= */
export const adminUpdateUsuario = async (req, res) => {
  const { id } = req.params;
  const { rol, region_id } = req.body;

  try {
    if (rol) {
      const [[rolRow]] = await db.query(
        "SELECT id FROM roles WHERE nombre = ?",
        [rol]
      );
      if (!rolRow) return res.json({ ok: false });

      await db.query(
        "UPDATE usuarios SET rol_id = ? WHERE id = ?",
        [rolRow.id, id]
      );
    }

    if ("region_id" in req.body) {
      await db.query(
        "UPDATE usuarios SET region_id = ? WHERE id = ?",
        [region_id || null, id]
      );
    }

    res.json({ ok: true });

  } catch (err) {
    console.error("ADMIN UPDATE:", err);
    res.status(500).json({ ok: false });
  }
};

/* =========================
   DELETE USUARIO
========================= */
export const adminDeleteUsuario = async (req, res) => {
  try {
    await db.query("DELETE FROM usuarios WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error("ADMIN DELETE:", err);
    res.status(500).json({ ok: false });
  }
};




