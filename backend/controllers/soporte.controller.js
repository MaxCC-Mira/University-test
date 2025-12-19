import { db } from "../db.js";

/* ============================
   TICKETS ASIGNADOS AL SOPORTE
============================ */
export const listarAsignados = async (req, res) => {
  try {
    const soporteId = req.user.id;

    const [rows] = await db.query(
      `
      SELECT 
        t.id,
        t.titulo,
        t.descripcion,
        t.prioridad,
        t.estado,
        t.creado_en,
        u.nombre AS usuario,
        r.nombre AS region
      FROM tickets t
      JOIN usuarios u ON u.id = t.usuario_id
      JOIN regiones r ON r.id = t.region_id
      WHERE t.soporte_id = ?
      ORDER BY t.creado_en DESC
      `,
      [soporteId]
    );

    res.json({ ok: true, tickets: rows });
  } catch (err) {
    console.error("listarAsignados:", err);
    res.status(500).json({ ok: false, message: "Error al listar tickets" });
  }
};

/* ============================
   CAMBIAR ESTADO DE TICKET
============================ */
export const cambiarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const estadosValidos = ["abierto", "en_proceso", "resuelto", "cerrado"];
    if (!estadosValidos.includes(estado)) {
      return res.json({ ok: false, message: "Estado inválido" });
    }

    await db.query(
      "UPDATE tickets SET estado = ? WHERE id = ?",
      [estado, id]
    );

    res.json({ ok: true, message: "Estado actualizado" });
  } catch (err) {
    console.error("cambiarEstado:", err);
    res.status(500).json({ ok: false, message: "Error al cambiar estado" });
  }
};
