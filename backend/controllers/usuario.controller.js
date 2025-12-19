// backend/controllers/usuario.controller.js
import { db } from "../db.js";

export async function updatePerfil(req, res) {
  try {
    const id = req.user.id;

    const { nombre, telefono, direccion, region_id } = req.body;
    const foto = req.file ? "/uploads/" + req.file.filename : null;

    // Construir SQL dinámico
    const fields = [];
    const params = [];

    if (nombre !== undefined) { fields.push("nombre = ?"); params.push(nombre); }
    if (telefono !== undefined) { fields.push("telefono = ?"); params.push(telefono || null); }
    if (direccion !== undefined) { fields.push("direccion = ?"); params.push(direccion || null); }
    if (region_id !== undefined) { fields.push("region_id = ?"); params.push(region_id || null); }
    if (foto) { fields.push("foto = ?"); params.push(foto); }

    if (fields.length === 0) {
      return res.json({ ok: false, message: "Nada que actualizar" });
    }

    params.push(id);
    const sql = `UPDATE usuarios SET ${fields.join(", ")} WHERE id = ?`;
    await db.query(sql, params);

    // Traer usuario actualizado (sin password)
    const [rows] = await db.query("SELECT id, nombre, email, rol, telefono, direccion, region_id, foto FROM usuarios WHERE id = ?", [id]);
    const usuario = rows[0];

    return res.json({ ok: true, usuario, foto: usuario.foto || null });
  } catch (err) {
    console.error("ERROR updatePerfil:", err);
    return res.status(500).json({ ok: false, message: "Error al actualizar perfil" });
  }
}

