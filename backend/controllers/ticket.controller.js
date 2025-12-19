import { db } from "../db.js";

// Crear Ticket (solo comerciante)
export const crearTicket = async (req, res) => {
  try {
    const { titulo, descripcion, prioridad } = req.body;
    const usuario_id = req.user.id;
    const region_id = req.user.region_id;

    if (!titulo || !descripcion) {
      return res.json({ ok: false, message: "Faltan datos" });
    }

    const [result] = await db.execute(
      `INSERT INTO tickets (usuario_id, titulo, descripcion, prioridad, region_id)
       VALUES (?, ?, ?, ?, ?)`,
      [usuario_id, titulo, descripcion, prioridad || "media", region_id]
    );

    res.json({ ok: true, ticket_id: result.insertId });
  } catch (err) {
    console.error("crearTicket:", err);
    res.status(500).json({ ok: false });
  }
};

// Tickets propios
export const misTickets = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT * FROM tickets WHERE usuario_id = ? ORDER BY creado_at DESC`,
      [req.user.id]
    );
    res.json({ ok: true, tickets: rows });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};

// Listar todos (admin)
export const listarTodos = async (req, res) => {
  try {
    let query = `
      SELECT t.*, u.nombre AS usuario, r.nombre AS region
      FROM tickets t
      LEFT JOIN usuarios u ON u.id = t.usuario_id
      LEFT JOIN regiones r ON r.id = t.region_id
    `;
    const params = [];

    if (req.user.rol === "admin_regional") {
      query += " WHERE t.region_id = ?";
      params.push(req.user.region_id);
    }

    query += " ORDER BY t.creado_at DESC";

    const [rows] = await db.execute(query, params);
    res.json({ ok: true, tickets: rows });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};

// Obtener ticket (con control de acceso)
export const obtenerTicket = async (req, res) => {
  try {
    const ticket_id = req.params.id;
    const [[ticket]] = await db.execute(`SELECT * FROM tickets WHERE id = ?`, [ticket_id]);
    if (!ticket) return res.status(404).json({ ok: false });

    // 🔒 Control de acceso
    if (
      req.user.rol === "comerciante" &&
      ticket.usuario_id !== req.user.id
    ) {
      return res.status(403).json({ ok: false, message: "Acceso denegado" });
    }

    if (
      req.user.rol === "admin_regional" &&
      ticket.region_id !== req.user.region_id
    ) {
      return res.status(403).json({ ok: false });
    }

    const [respuestas] = await db.execute(
      `SELECT r.*, u.nombre AS autor
       FROM ticket_respuestas r
       LEFT JOIN usuarios u ON u.id = r.usuario_id
       WHERE ticket_id = ?
       ORDER BY creado_at ASC`,
      [ticket_id]
    );

    res.json({ ok: true, ticket, respuestas });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};

// Responder ticket
export const responderTicket = async (req, res) => {
  try {
    const { mensaje } = req.body;
    const ticket_id = req.params.id;

    await db.execute(
      `INSERT INTO ticket_respuestas (ticket_id, usuario_id, mensaje)
       VALUES (?, ?, ?)`,
      [ticket_id, req.user.id, mensaje]
    );

    // ⏳ pasa a en_proceso
    await db.execute(
      `UPDATE tickets SET estado = 'en_proceso' WHERE id = ?`,
      [ticket_id]
    );

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};

// Cambiar estado
export const cambiarEstado = async (req, res) => {
  try {
    const estadosValidos = ["abierto", "en_proceso", "resuelto", "cerrado"];
    const { estado } = req.body;

    if (!estadosValidos.includes(estado)) {
      return res.json({ ok: false, message: "Estado inválido" });
    }

    await db.execute(
      `UPDATE tickets SET estado = ? WHERE id = ?`,
      [estado, req.params.id]
    );

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};

// Asignar ticket
export const asignarTicket = async (req, res) => {
  try {
    await db.execute(
      `UPDATE tickets SET asignado_a = ? WHERE id = ?`,
      [req.body.asignado_a, req.params.id]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false });
  }
};

// Tickets asignados a soporte
export const ticketsAsignadosSoporte = async (req, res) => {
  try {
    const soporteId = req.user.id;

    const [rows] = await db.execute(
      `SELECT t.*, u.nombre AS usuario, r.nombre AS region
       FROM tickets t
       LEFT JOIN usuarios u ON u.id = t.usuario_id
       LEFT JOIN regiones r ON r.id = t.region_id
       WHERE t.asignado_a = ?
       ORDER BY t.creado_at DESC`,
      [soporteId]
    );

    res.json({ ok: true, tickets: rows });
  } catch (err) {
    console.error("ticketsAsignadosSoporte:", err);
    res.status(500).json({ ok: false });
  }
};

