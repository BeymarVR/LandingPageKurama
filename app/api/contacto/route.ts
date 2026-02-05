import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, email, telefono, mensaje } = body;

    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        { error: "Faltan campos requeridos: nombre, email, mensaje" },
        { status: 400 }
      );
    }

    // Aquí puedes: guardar en BD, enviar email (Nodemailer, Resend, etc.) o solo loguear.
    console.log("Contacto recibido:", { nombre, email, telefono, mensaje });

    return NextResponse.json({ ok: true, message: "Mensaje recibido" });
  } catch (e) {
    console.error("Error en API contacto:", e);
    return NextResponse.json(
      { error: "Error al procesar el mensaje" },
      { status: 500 }
    );
  }
}
