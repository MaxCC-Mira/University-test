// backend/controllers/adminUsers.controller.js
import { db } from "../db.js";
import bcrypt from "bcryptjs";

// Listar usuarios (incluye region_nombre)
export const listUsers = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT u.id, u.nombre, u.email, u.rol, u.region_id, r.nombre AS region_nombre
       FROM usuarios u
       LEFT JOIN regiones r ON r.id = u.region_id
       ORDER BY u.id DESC`
    );
    // devolver array directamente (frontend espera array)
    res.json(rows);
  } catch (err) {
    console.error("ERROR listUsers:", err);
    res.status(500).json({ ok: false, message: "Error listando usuarios" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { nombre, email, password, rol, region_id } = req.body;
    if (!nombre || !email) return res.status(400).json({ ok: false, message: "Nombre y email requeridos" });

    const hashed = await bcrypt.hash(password || "123456", 10);
    const [result] = await db.query(
      "INSERT INTO usuarios (nombre, email, password, rol, region_id) VALUES (?,?,?,?,?)",
      [nombre, email, hashed, rol || "comerciante", region_id || null]
    );
    res.json({ ok: true, id: result.insertId });
  } catch (err) {
    console.error("ERROR createUser:", err);
    res.status(400).json({ ok: false, message: "Error creando usuario" });
  }
};

// UPDATE seguro: solo campos que vienen en req.body se actualizan
export const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    // obtener usuario actual
    const [[existing]] = await db.query("SELECT * FROM usuarios WHERE id = ?", [id]);
    if (!existing) return res.status(404).json({ ok: false, message: "Usuario no encontrado" });

    // Campos permitidos
    const allowed = ["nombre", "email", "rol", "region_id", "telefono", "direccion", "foto", "password"];
    const updates = {};
    for (const field of allowed) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    // manejar password si viene
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    // si no hay cambios
    if (Object.keys(updates).length === 0) {
      return res.json({ ok: true, message: "Nada que actualizar" });
    }

    // Construir SQL dinámico
    const setParts = [];
    const params = [];
    for (const [k, v] of Object.entries(updates)) {
      setParts.push(`${k} = ?`);
      params.push(v === "" ? null : v); // convertir "" a null para region_id vacío, etc.
    }
    params.push(id);

    const sql = `UPDATE usuarios SET ${setParts.join(", ")} WHERE id = ?`;
    await db.query(sql, params);

    // devolver el usuario actualizado
    const [[updated]] = await db.query("SELECT id, nombre, email, rol, region_id, telefono, direccion, foto FROM usuarios WHERE id = ?", [id]);

    res.json({ ok: true, usuario: updated });
  } catch (err) {
    console.error("ERROR updateUser:", err);
    res.status(500).json({ ok: false, message: "Error actualizando usuario" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    await db.query("DELETE FROM usuarios WHERE id = ?", [id]);
    res.json({ ok: true });
  } catch (err) {
    console.error("ERROR deleteUser:", err);
    res.status(500).json({ ok: false, message: "Error eliminando usuario" });
  }
};





