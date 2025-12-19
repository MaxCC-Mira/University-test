// backend/routes/regiones.routes.js
import { Router } from "express";
import { listRegiones, createRegion, deleteRegion } from "../controllers/regiones.controller.js";
import { auth, requireRole } from "../middleware/auth.js";

const router = Router();

// pública (register/perfil usan esta ruta)
router.get("/", listRegiones);

// protegido (solo admin general)
router.post("/", auth, requireRole("admin_general"), createRegion);
router.delete("/:id", auth, requireRole("admin_general"), deleteRegion);

export default router;

