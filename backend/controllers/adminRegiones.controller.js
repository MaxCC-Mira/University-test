import { db } from "../db.js";

export const listRegiones = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, nombre FROM regiones ORDER BY id ASC");
    res.json(rows);
  } catch (err) {
    console.error("ERROR listRegiones:", err);
    res.status(500).json({ ok: false });
  }
};
