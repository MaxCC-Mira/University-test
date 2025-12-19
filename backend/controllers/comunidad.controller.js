import { db } from "../db.js";

export const listarPublicaciones = async (req, res) => {
  const [rows] = await db.query(`
    SELECT p.*, u.nombre AS autor,
      (SELECT COUNT(*) FROM publicacion_reacciones r WHERE r.publicacion_id = p.id AND r.tipo='like') AS likes,
      (SELECT COUNT(*) FROM publicacion_reacciones r WHERE r.publicacion_id = p.id AND r.tipo='love') AS loves
    FROM publicaciones p
    JOIN usuarios u ON u.id = p.usuario_id
    WHERE p.estado = 'activo'
    ORDER BY p.creado_at DESC
  `);

  for (const post of rows) {
    const [comments] = await db.query(`
      SELECT c.id, c.texto, u.nombre AS autor
      FROM publicacion_comentarios c
      JOIN usuarios u ON u.id = c.usuario_id
      WHERE c.publicacion_id = ?
      ORDER BY c.creado_at ASC
    `, [post.id]);

    post.comments = comments;
  }

  res.json({ posts: rows });
};

export const crearPublicacion = async (req, res) => {
  const { texto, link } = req.body;
  const tipo = req.user.rol === "proveedor" ? "producto" : "normal";

  await db.query(
    `INSERT INTO publicaciones (usuario_id, texto, link, tipo)
     VALUES (?,?,?,?)`,
    [req.user.id, texto, link || null, tipo]
  );

  res.json({ ok: true });
};

export const comentar = async (req, res) => {
  await db.query(
    `INSERT INTO publicacion_comentarios (publicacion_id, usuario_id, texto)
     VALUES (?,?,?)`,
    [req.params.id, req.user.id, req.body.texto]
  );
  res.json({ ok: true });
};

export const reaccionar = async (req, res) => {
  const { tipo } = req.body;

  await db.query(
    `INSERT IGNORE INTO publicacion_reacciones (publicacion_id, usuario_id, tipo)
     VALUES (?,?,?)`,
    [req.params.id, req.user.id, tipo]
  );
  res.json({ ok: true });
};

export const cambiarEstado = async (req, res) => {
  await db.query(
    `UPDATE publicaciones SET estado=? WHERE id=?`,
    [req.body.estado, req.params.id]
  );
  res.json({ ok: true });
};
