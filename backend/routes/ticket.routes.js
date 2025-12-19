import { Router } from "express";
import { auth, requireRole } from "../middleware/auth.js";
import {
  crearTicket,
  misTickets,
  listarTodos,
  obtenerTicket,
  responderTicket,
  cambiarEstado,
  asignarTicket
} from "../controllers/ticket.controller.js";

const router = Router();

// Comerciante
router.post("/", auth, requireRole("comerciante"), crearTicket);
router.get("/mis", auth, requireRole("comerciante"), misTickets);

// Admin / Soporte
router.get("/", auth, requireRole("admin_general", "admin_regional"), listarTodos);

// Ver ticket (controlado en controller)
router.get("/:id", auth, obtenerTicket);

// Responder
router.post("/:id/responder", auth, requireRole("proveedor", "admin_general", "admin_regional"), responderTicket);

// Estado
router.put("/:id/estado", auth, requireRole("admin_general", "admin_regional"), cambiarEstado);

// Asignar
router.put("/:id/asignar", auth, requireRole("admin_general"), asignarTicket);

export default router;
