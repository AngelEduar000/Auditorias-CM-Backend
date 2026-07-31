import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const MAIL_FROM = process.env.MAIL_FROM || 'no-reply@empresa.com';

let transporter: nodemailer.Transporter | null = null;
if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });
} else {
  console.warn('SMTP no configurado. Los correos no se enviarán. Configura SMTP_HOST/SMTP_USER/SMTP_PASS en .env');
}

export async function sendWelcomeEmail(to: string, nombre?: string) {
  if (!transporter) {
    console.log('sendWelcomeEmail skipped: no transporter configured');
    return;
  }

  const html = `<p>Hola ${nombre ?? ''},</p>
    <p>Bienvenido al sistema de Auditorías. Tu cuenta fue creada y puedes iniciar sesión con tu correo.</p>`;

  return transporter.sendMail({
    from: MAIL_FROM,
    to,
    subject: 'Bienvenido al sistema',
    html
  });
}
