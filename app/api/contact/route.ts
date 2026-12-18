import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { join } from "node:path";

export const runtime = "nodejs";

type ContactData = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
};

const validServices = new Set([
  "Sitio web",
  "Sistema a medida",
  "Desarrollo integral",
  "Otra consulta",
]);

export async function POST(request: Request) {
  let body: ContactData;
  try {
    body = (await request.json()) as ContactData;
  } catch {
    return NextResponse.json({ message: "Datos inválidos." }, { status: 400 });
  }

  if (body.website) {
    // Honeypot: aparentar éxito sin entregar spam.
    return NextResponse.json({ message: "Consulta recibida." });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    name.length < 2 || name.length > 100 ||
    email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length > 50 ||
    !validServices.has(service) ||
    message.length < 10 || message.length > 4000
  ) {
    return NextResponse.json(
      { message: "Revisá los campos del formulario e intentá de nuevo." },
      { status: 400 }
    );
  }

  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER?.trim();
  // Las contraseñas de aplicación de Google pueden mostrarse agrupadas con espacios.
  const password = process.env.SMTP_PASSWORD?.replaceAll(" ", "");
  const to = process.env.CONTACT_TO_EMAIL?.trim() || "leonardoandrespacheco1998@gmail.com";

  if (!user || !password || !Number.isInteger(port) || port < 1 || port > 65535) {
    return NextResponse.json(
      { message: "El formulario todavía no está habilitado. Por ahora, escribime por Instagram." },
      { status: 503 }
    );
  }

  const text = [
    "Nueva consulta desde Leonardo Web Services",
    "",
    `Nombre: ${name}`,
    `Email: ${email}`,
    `Teléfono: ${phone || "No proporcionado"}`,
    `Servicio: ${service}`,
    "",
    "Mensaje:",
    message,
  ].join("\n");

  // HTML con valores escapados: los textos del formulario nunca se interpretan como código.
  const escapeHtml = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const field = (label: string, value: string) => `
    <tr><td style="padding:15px 0;border-bottom:1px solid #e3e2df;vertical-align:top">
      <div style="color:#287987;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:7px">${label}</div>
      <div style="color:#252525;font-size:15px;line-height:1.6;overflow-wrap:anywhere">${escapeHtml(value)}</div>
    </td></tr>`;

  const html = `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#eeeeec;font-family:Arial,Helvetica,sans-serif;color:#252525">
  <div style="display:none;font-size:1px;color:#eeeeec;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden">Nueva consulta de ${escapeHtml(name)} · ${escapeHtml(service)}</div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#eeeeec">
    <tr><td align="center" style="padding:32px 12px">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;background:#ffffff;border:1px solid #e2e2de">
        <tr><td style="padding:22px 30px;background-color:#ffffff;border-bottom:1px solid #eeeeeb">
          <img src="cid:leonardo-original-logo@webservices" width="82" alt="Leonardo Web Services" style="display:block;width:82px;max-width:100%;height:auto;border:0">
        </td></tr>
        <tr><td style="padding:26px 30px 18px">
          <div style="color:#287987;font-size:10px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px">LEONARDO WEB SERVICES / CONTACTO</div>
          <div style="font-size:25px;line-height:1.2;font-weight:800;letter-spacing:-.7px;color:#151515">NUEVA <span style="color:#d13439">CONSULTA</span><span style="color:#e6b72e">.</span></div>
          <p style="margin:10px 0 0;color:#666666;font-size:13px;line-height:1.65">Alguien completó el formulario de tu portfolio. Estos son los datos para darle seguimiento.</p>
        </td></tr>
        <tr><td style="padding:0 30px 16px">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
            ${field("Nombre", name)}
            ${field("Email", email)}
            ${field("WhatsApp / teléfono", phone || "No proporcionado")}
            ${field("Servicio", service)}
          </table>
        </td></tr>
        <tr><td style="padding:0 30px 26px">
          <div style="color:#287987;font-size:10px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;margin:0 0 12px">MENSAJE DEL PROYECTO</div>
          <div style="padding:16px;background:#f6f6f3;border-left:3px solid #ea743c;color:#252525;font-size:14px;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(message)}</div>
        </td></tr>
        <tr><td style="padding:0 30px 28px">
          <a href="mailto:${encodeURIComponent(email)}" style="display:inline-block;background:#2896a4;color:#080808;text-decoration:none;border-radius:20px;padding:11px 18px;font-size:12px;font-weight:700">Responder consulta &rarr;</a>
          <p style="font-size:12px;color:#8f8f8f;line-height:1.5;margin:15px 0 0">También podés usar Responder en Gmail: el correo del cliente está configurado como Reply-To.</p>
        </td></tr>
        <tr><td style="border-top:1px solid #e9e9e5;padding:16px 30px;color:#777;font-size:11px;letter-spacing:1px">DISEÑO &nbsp;·&nbsp; DESARROLLO &nbsp;·&nbsp; ESTRATEGIA</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass: password },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    await transporter.sendMail({
      from: `Leonardo Web Services <${user}>`,
      to,
      replyTo: { name, address: email },
      subject: `[Leonardo Web Services] Consulta de ${name.replaceAll(String.fromCharCode(10), " ").replaceAll(String.fromCharCode(13), " ")}`,
      text,
      html,
      attachments: [{
        filename: "logo-negro.png",
        path: join(process.cwd(), "public", "logo-negro.png"),
        cid: "leonardo-original-logo@webservices",
      }],
    });

    return NextResponse.json({ message: "Consulta enviada correctamente." });
  } catch (error) {
    console.error("Error al enviar correo del formulario por SMTP.", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { message: "No se pudo enviar en este momento. Probá de nuevo o escribime por Instagram." },
      { status: 502 }
    );
  }
}
