import { Router } from "express";
import { auth, requireRole } from "../middleware/auth.js";
import {
  crearPublicacion,
  misPublicaciones,
  actualizarPublicacion,
  eliminarPublicacion
} from "../controllers/proveedor.controller.js";

const router = Router();

router.use(auth, requireRole("proveedor"));

router.get("/publicaciones", misPublicaciones);
router.post("/publicaciones", crearPublicacion);
router.put("/publicaciones/:id", actualizarPublicacion);
router.delete("/publicaciones/:id", eliminarPublicacion);

export default router;
