import bcrypt from "bcryptjs";
import { db } from "../db.js";

async function run() {
  try {
    const password = "Admin123!";
    const hashed = await bcrypt.hash(password, 10);

    // 1️⃣ Obtener el ID del rol admin_general
    const [roles] = await db.query(
      "SELECT id FROM roles WHERE nombre = 'admin_general'"
    );

    if (!roles.length) {
      console.error("❌ Rol admin_general no existe");
      process.exit(1);
    }

    const rol_id = roles[0].id;

    // 2️⃣ Insertar usuario admin
    const [result] = await db.query(
      `INSERT INTO usuarios 
        (nombre, email, password, rol_id, email_verificado)
       VALUES (?, ?, ?, ?, true)`,
      [
        "Admin Principal",
        "admin@admin.cl",
        hashed,
        rol_id
      ]
    );

    console.log("✔ Admin creado con ID:", result.insertId);
    console.log("📧 Email: admin@admin.cl");
    console.log("🔑 Contraseña:", password);

  } catch (err) {
    console.error("❌ Error creando admin:", err);
  } finally {
    process.exit();
  }
}

run();

