import { Router } from "express";
import { auth, requireRole } from "../middleware/auth.js";
import {
  listarPublicaciones,
  crearPublicacion,
  comentar,
  reaccionar,
  cambiarEstado
} from "../controllers/comunidad.controller.js";

const router = Router();

router.get("/", auth, listarPublicaciones);
router.post("/", auth, requireRole("comerciante","proveedor"), crearPublicacion);
router.post("/:id/comentario", auth, comentar);
router.post("/:id/reaccion", auth, reaccionar);
router.put("/:id/estado", auth, requireRole("admin_general","admin_regional"), cambiarEstado);

export default router;
