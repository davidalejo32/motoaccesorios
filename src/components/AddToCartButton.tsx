"use client";

import { useCarritoStore } from "@/lib/store";
import { useState } from "react";

interface AddToCartButtonProps {
  producto: {
    id: number;
    nombre: string;
    slug: string;
    precio: number;
    imagen_principal?: string | null;
    stock: number;
  };
}

export default function AddToCartButton({ producto }: AddToCartButtonProps) {
  const addItem = useCarritoStore((state) => state.addItem);
  const [agregado, setAgregado] = useState(false);

  const handleAdd = () => {
    if (producto.stock <= 0) return;
    addItem({
      productoId: producto.id,
      nombre: producto.nombre,
      slug: producto.slug,
      precio: producto.precio,
      imagen_principal: producto.imagen_principal,
      stock: producto.stock,
    });
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={producto.stock <= 0}
      className={`w-full font-display font-bold text-sm uppercase tracking-wider py-3.5 rounded-full transition-all flex items-center justify-center gap-2 ${
        agregado
          ? "bg-green-600 text-white"
          : producto.stock > 0
          ? "bg-primary-container text-white hover:shadow-glow"
          : "bg-surface-container-high text-on-surface-variant cursor-not-allowed"
      }`}
    >
      <span className="material-symbols-outlined text-lg">
        {agregado ? "check" : "shopping_cart"}
      </span>
      {agregado
        ? "Agregado al Carrito"
        : producto.stock > 0
        ? "Agregar al Carrito"
        : "Agotado"}
    </button>
  );
}
