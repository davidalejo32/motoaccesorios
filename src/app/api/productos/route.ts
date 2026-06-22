import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const buscar = searchParams.get("buscar");
    const categoria = searchParams.get("categoria");
    const marca = searchParams.get("marca");
    const orden = searchParams.get("orden");
    const pagina = parseInt(searchParams.get("pagina") || "1");
    const limite = parseInt(searchParams.get("limite") || "12");

    const where: Record<string, unknown> = { activo: true };

    if (buscar) {
      const q = buscar.trim();
      where.OR = [
        { nombre: { contains: q } },
        { descripcion_corta: { contains: q } },
        { marca: { nombre: { contains: q } } },
        { categoria: { nombre: { contains: q } } },
      ];
    }
    if (categoria) {
      where.categoria = { slug: categoria };
    }
    if (marca) {
      where.marca = { nombre: { contains: marca } };
    }

    const orderBy: Record<string, string> =
      orden === "precio_asc"
        ? { precio: "asc" }
        : orden === "precio_desc"
        ? { precio: "desc" }
        : { creado_en: "desc" };

    const [productos, total] = await Promise.all([
      prisma.productos.findMany({
        where,
        include: { marca: true, categoria: true },
        orderBy,
        skip: (pagina - 1) * limite,
        take: limite,
      }),
      prisma.productos.count({ where }),
    ]);

    return NextResponse.json({
      productos,
      paginas: Math.ceil(total / limite),
      pagina_actual: pagina,
      total,
    });
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return NextResponse.json(
      { error: "Error al obtener productos" },
      { status: 500 }
    );
  }
}
