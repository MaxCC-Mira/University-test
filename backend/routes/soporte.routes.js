import { Router } from "express";
import {
  listarAsignados,
  cambiarEstado
} from "../controllers/soporte.controller.js";
import { auth } from "../middleware/auth.js";
import { checkRol } from "../middleware/checkRol.js";

const router = Router();

/* Tickets asignados al soporte */
router.get(
  "/asignados",
  auth,
  checkRol(["soporte", "admin_regional", "admin_general"]),
  listarAsignados
);

/* Cambiar estado de ticket */
router.put(
  "/:id/estado",
  auth,
  checkRol(["soporte", "admin_regional", "admin_general"]),
  cambiarEstado
);

export default router;
