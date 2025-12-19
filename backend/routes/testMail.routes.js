import { Router } from "express";
import { sendVerificationEmail } from "../utils/mailer.js";

const router = Router();

router.get("/test-mail", async (req, res) => {
  try {
    await sendVerificationEmail("test@mailtrap.io", "TOKEN_DE_PRUEBA");
    res.json({ ok: true, message: "Correo enviado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
});

export default router;
