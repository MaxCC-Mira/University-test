import { Router } from "express";
import { regionalStats, regionalUsers } from "../controllers/regional.controller.js";
import { listarTodos } from "../controllers/ticket.controller.js";
import { auth, requireRole } from "../middleware/auth.js";

const router = Router();

// stats
router.get("/stats", auth, requireRole("admin_regional"), regionalStats);

// usuarios
router.get("/usuarios", auth, requireRole("admin_regional"), regionalUsers);

// tickets (NUEVO)
router.get("/tickets", auth, requireRole("admin_regional"), listarTodos);

export default router;
