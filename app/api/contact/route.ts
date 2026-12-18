import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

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
