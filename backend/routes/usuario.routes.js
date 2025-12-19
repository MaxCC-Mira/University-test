// backend/routes/usuario.routes.js
import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { updatePerfil } from "../controllers/usuario.controller.js";

const router = Router();

// PUT /api/usuario/update  (auth + posible file upload)
router.put("/update", auth, upload.single("foto"), updatePerfil);

export default router;
