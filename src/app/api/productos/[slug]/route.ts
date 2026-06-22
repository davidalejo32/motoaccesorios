import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const producto = await prisma.productos.findUnique({
      where: { slug },
      include: {
        marca: true,
        categoria: true,
        imagenes: { orderBy: { orden: "asc" } },
        variantes: true,
        resenas: {
          where: { aprobada: true },
          include: { usuario: { select: { nombre: true } } },
        },
      },
    });

    if (!producto) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(producto);
  } catch (error) {
    console.error("Error al obtener producto:", error);
    return NextResponse.json(
      { error: "Error al obtener producto" },
      { status: 500 }
    );
  }
}
