import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const GET = auth(async function GET(req) {
  const userId = Number(req.auth?.user?.id);

  if (!userId) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const usuario = await prisma.usuarios.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nombre: true,
        email: true,
        telefono: true,
        direccion: true,
        ciudad: true,
        codigo_postal: true,
        pais: true,
        avatar: true,
        rol: true,
        puntos_lealtad: true,
        creado_en: true,
      },
    });

    if (!usuario) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
    }

    return NextResponse.json({ usuario });
  } catch (error) {
    console.error("Error al obtener perfil:", error);
    return NextResponse.json({ error: "Error al obtener perfil" }, { status: 500 });
  }
});

export const PUT = auth(async function PUT(req) {
  const userId = Number(req.auth?.user?.id);

  if (!userId) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const { nombre, telefono, direccion, ciudad, codigo_postal, pais } = await req.json();

    const usuario = await prisma.usuarios.update({
      where: { id: userId },
      data: {
        ...(nombre && { nombre }),
        ...(telefono !== undefined && { telefono }),
        ...(direccion !== undefined && { direccion }),
        ...(ciudad !== undefined && { ciudad }),
        ...(codigo_postal !== undefined && { codigo_postal }),
        ...(pais !== undefined && { pais }),
      },
      select: {
        id: true,
        nombre: true,
        email: true,
        telefono: true,
        direccion: true,
        ciudad: true,
        codigo_postal: true,
        pais: true,
      },
    });

    return NextResponse.json({ usuario });
  } catch (error) {
    console.error("Error al actualizar perfil:", error);
    return NextResponse.json({ error: "Error al actualizar perfil" }, { status: 500 });
  }
});
