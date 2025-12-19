import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

export const sendVerificationEmail = async (email, token) => {
  const link = `${process.env.FRONTEND_URL}/verificar-email/${token}`;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: "Verifica tu cuenta",
    html: `
      <h2>Bienvenido a Comunidad</h2>
      <p>Para activar tu cuenta, haz clic en el siguiente enlace:</p>
      <a href="${link}">Verificar correo</a>
      <p>Si no creaste esta cuenta, ignora este mensaje.</p>
    `
  });
};

