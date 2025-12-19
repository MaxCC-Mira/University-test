import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();

// crear app PRIMERO
const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// utils
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// static
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
import authRoutes from "./routes/auth.routes.js";
import usuarioRoutes from "./routes/usuario.routes.js";
import ticketRoutes from "./routes/ticket.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import regionalRoutes from "./routes/regional.routes.js";
import regionesRoutes from "./routes/regiones.routes.js";
import soporteRoutes from "./routes/soporte.routes.js";
import proveedorRoutes from "./routes/proveedor.routes.js";
import comunidadRoutes from "./routes/comunidad.routes.js";
import testMailRoutes from "./routes/testMail.routes.js";

// mount API routes
app.use("/api/auth", authRoutes);
app.use("/api/usuario", usuarioRoutes);
app.use("/api/ticket", ticketRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/regional", regionalRoutes);
app.use("/api/regiones", regionesRoutes);
app.use("/api/soporte", soporteRoutes);
app.use("/api/proveedor", proveedorRoutes);
app.use("/api/comunidad", comunidadRoutes);
app.use("/api", testMailRoutes);

// health check
app.get("/", (req, res) => res.send("API running"));

// start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`)
);
