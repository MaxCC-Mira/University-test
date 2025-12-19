import { Router } from "express";
import { auth } from "../middleware/auth.js";
import {
  adminStats,
  adminGeneral,
  adminListTickets,
  adminListUsuarios,
  adminUpdateUsuario,
  adminDeleteUsuario
} from "../controllers/admin.controller.js";

const router = Router();

router.use(auth);

router.get("/stats", adminStats);
router.get("/general", adminGeneral);
router.get("/tickets", adminListTickets);
router.get("/usuarios", adminListUsuarios);
router.put("/usuario/:id", adminUpdateUsuario);
router.delete("/usuario/:id", adminDeleteUsuario);

export default router;
