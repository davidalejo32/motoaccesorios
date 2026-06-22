import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { nombre, email, telefono, contrasena } = await req.json();

    if (!nombre || !email || !contrasena) {
      return NextResponse.json(
        { error: "Nombre, email y contraseña son obligatorios" },
        { status: 400 }
      );
    }

    const existente = await prisma.usuarios.findUnique({
      where: { email },
    });

    if (existente) {
      return NextResponse.json(
        { error: "Ya existe una cuenta con este email" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(contrasena, 12);

    const usuario = await prisma.usuarios.create({
      data: {
        nombre,
        email,
        telefono: telefono || null,
        contrasena: hashedPassword,
      },
    });

    return NextResponse.json(
      {
        mensaje: "Usuario registrado exitosamente",
        usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error en registro:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
