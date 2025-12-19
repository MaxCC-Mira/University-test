import { db } from "../db.js";

export const misPublicaciones = async (req, res) => {
  const proveedor_id = req.user.id;
  const [rows] = await db.query(
    "SELECT * FROM publicaciones WHERE proveedor_id = ? ORDER BY creado_at DESC",
    [proveedor_id]
  );
  res.json({ ok: true, publicaciones: rows });
};

export const crearPublicacion = async (req, res) => {
  const proveedor_id = req.user.id;
  const { titulo, descripcion, precio } = req.body;

  await db.query(
    `INSERT INTO publicaciones (proveedor_id, titulo, descripcion, precio)
     VALUES (?, ?, ?, ?)`,
    [proveedor_id, titulo, descripcion, precio]
  );

  res.json({ ok: true });
};

export const actualizarPublicacion = async (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, precio, activo } = req.body;

  await db.query(
    `UPDATE publicaciones
     SET titulo=?, descripcion=?, precio=?, activo=?
     WHERE id=?`,
    [titulo, descripcion, precio, activo, id]
  );

  res.json({ ok: true });
};

export const eliminarPublicacion = async (req, res) => {
  await db.query("DELETE FROM publicaciones WHERE id=?", [req.params.id]);
  res.json({ ok: true });
};
