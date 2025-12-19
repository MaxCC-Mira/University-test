// backend/controllers/regiones.controller.js
import { db } from "../db.js";

export const listRegiones = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, nombre FROM regiones ORDER BY id ASC"
    );

    res.json({
      ok: true,
      regiones: rows
    });

  } catch (err) {
    console.error("Error listando regiones:", err);
    res.json({
      ok: false,
      message: "Error listando regiones"
    });
  }
};

export const createRegion = async (req, res) => {
  const { nombre, codigo } = req.body;

  if (!nombre) return res.json({ ok: false, message: "Falta nombre" });

  try {
    await db.query(
      "INSERT INTO regiones (nombre, codigo) VALUES (?, ?)",
      [nombre, codigo || null]
    );

    res.json({ ok: true, message: "Región creada" });

  } catch (err) {
    console.error("Error creando región:", err);
    res.json({ ok: false, message: "Error creando región" });
  }
};

export const deleteRegion = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query("DELETE FROM regiones WHERE id = ?", [id]);
    res.json({ ok: true, message: "Región eliminada" });
  } catch (err) {
    console.error("Error eliminando región:", err);
    res.json({ ok: false, message: "Error eliminando región" });
  }
};
  





