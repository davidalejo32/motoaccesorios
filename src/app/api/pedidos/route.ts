import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const GET = auth(async function GET(req) {
  const userId = Number(req.auth?.user?.id);

  if (!userId) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const pedidos = await prisma.pedidos.findMany({
      where: { usuarioId: userId },
      include: {
        items: {
          include: { producto: { select: { nombre: true } } },
        },
      },
      orderBy: { creado_en: "desc" },
    });

    return NextResponse.json({ pedidos });
  } catch (error) {
    console.error("Error al obtener pedidos:", error);
    return NextResponse.json({ error: "Error al obtener pedidos" }, { status: 500 });
  }
});

export const POST = auth(async function POST(req) {
  const userId = Number(req.auth?.user?.id);

  if (!userId) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const { items, direccionId, metodo_pago, notas } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "El carrito está vacío" }, { status: 400 });
    }

    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const producto = await prisma.productos.findUnique({
        where: { id: item.productoId },
      });

      if (!producto) {
        return NextResponse.json({ error: `Producto ${item.productoId} no encontrado` }, { status: 400 });
      }

      const precio = Number(producto.precio_descuento || producto.precio);
      const itemSubtotal = precio * item.cantidad;
      subtotal += itemSubtotal;

      orderItems.push({
        productoId: item.productoId,
        cantidad: item.cantidad,
        precio,
        subtotal: itemSubtotal,
      });
    }

    const impuestos = Math.round(subtotal * 0.19);
    const envio = subtotal > 200000 ? 0 : 15000;
    const total = subtotal + impuestos + envio;

    const pedido = await prisma.pedidos.create({
      data: {
        usuarioId: userId,
        direccionId: direccionId || null,
        subtotal,
        impuestos,
        envio,
        total,
        metodo_pago: metodo_pago || "Efectivo",
        notas: notas || null,
        items: {
          create: orderItems,
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ pedido }, { status: 201 });
  } catch (error) {
    console.error("Error al crear pedido:", error);
    return NextResponse.json({ error: "Error al crear pedido" }, { status: 500 });
  }
});
