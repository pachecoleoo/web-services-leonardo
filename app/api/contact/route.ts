import { NextResponse } from "next/server";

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

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || "leonardoandrespacheco1998@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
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
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Leonardo Web Services] Consulta de ${name}`,
        text,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      console.error("No se pudo entregar el correo de contacto.", response.status);
      return NextResponse.json(
        { message: "No se pudo enviar en este momento. Probá por Instagram." },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: "Consulta enviada correctamente." });
  } catch {
    return NextResponse.json(
      { message: "No se pudo enviar en este momento. Probá por Instagram." },
      { status: 502 }
    );
  }
}
