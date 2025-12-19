import { db } from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendVerificationEmail } from "../utils/mailer.js";

/* =========================
   REGISTER
========================= */
export const register = async (req, res) => {
  try {
    const {
      nombre,
      email,
      password,
      telefono,
      direccion,
      region_id,
      rol
    } = req.body;

    if (!nombre || !email || !password) {
      return res.json({ ok: false, message: "Faltan datos obligatorios" });
    }

    if (password.length < 8) {
      return res.json({ ok: false, message: "Contraseña muy corta" });
    }

    const [exists] = await db.query(
      "SELECT id FROM usuarios WHERE email = ?",
      [email]
    );

    if (exists.length) {
      return res.json({ ok: false, message: "Correo ya registrado" });
    }

    const [rolRow] = await db.query(
      "SELECT id FROM roles WHERE nombre = ?",
      [rol || "comerciante"]
    );

    if (!rolRow.length) {
      return res.json({ ok: false, message: "Rol inválido" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const emailToken = crypto.randomBytes(32).toString("hex");

    await db.query(
      `INSERT INTO usuarios
      (nombre, email, password, rol_id, telefono, direccion, region_id, email_verificado, email_token)
      VALUES (?, ?, ?, ?, ?, ?, ?, false, ?)`,
      [
        nombre,
        email,
        hashed,
        rolRow[0].id,
        telefono || null,
        direccion || null,
        region_id || null,
        emailToken
      ]
    );

    await sendVerificationEmail(email, emailToken);

    return res.json({
      ok: true,
      message: "Cuenta creada. Revisa tu correo para verificarla."
    });

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    return res.status(500).json({ ok: false });
  }
};

/* =========================
   VERIFY EMAIL
========================= */
export const verifyEmail = async (req, res) => {
  const { token } = req.params;

  const [rows] = await db.query(
    "SELECT id FROM usuarios WHERE email_token = ?",
    [token]
  );

  if (!rows.length) {
    return res.status(400).json({ ok: false, message: "Token inválido" });
  }

  await db.query(
    "UPDATE usuarios SET email_verificado = true, email_token = NULL WHERE id = ?",
    [rows[0].id]
  );

  return res.json({ ok: true });
};

/* =========================
   LOGIN
========================= */
export const login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query(`
    SELECT u.id, u.nombre, u.email, u.password,
           u.region_id, r.nombre AS rol, u.email_verificado
    FROM usuarios u
    JOIN roles r ON r.id = u.rol_id
    WHERE u.email = ?
  `, [email]);

  if (!rows.length) {
    return res.json({ ok: false, message: "Usuario no existe" });
  }

  const user = rows[0];

  if (!user.email_verificado) {
    return res.json({ ok: false, message: "Debes verificar tu correo" });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.json({ ok: false, message: "Contraseña incorrecta" });
  }

  const token = jwt.sign(
    { id: user.id, rol: user.rol, region_id: user.region_id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.TOKEN_EXP || "8h" }
  );

  delete user.password;
  delete user.email_verificado;

  return res.json({ ok: true, token, user });
};

/* =========================
   ME
========================= */
export const me = async (req, res) => {
  const [rows] = await db.query(`
    SELECT u.id, u.nombre, u.email, r.nombre AS rol, u.region_id
    FROM usuarios u
    JOIN roles r ON r.id = u.rol_id
    WHERE u.id = ?
  `, [req.user.id]);

  return res.json(rows[0]);
};





