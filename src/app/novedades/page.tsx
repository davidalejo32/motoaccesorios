"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useCarritoStore } from "@/lib/store";

interface Producto {
  id: number;
  nombre: string;
  slug: string;
  descripcion_corta: string | null;
  precio: number;
  precio_descuento: number | null;
  stock: number;
  imagen_principal: string | null;
  destacado: boolean;
  creado_en: string;
  marca: { nombre: string } | null;
  categoria: { nombre: string; slug: string } | null;
}

export default function NovedadesPage() {
  const addItem = useCarritoStore((s) => s.addItem);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  useEffect(() => {
    fetch("/api/productos?limite=20")
      .then((r) => r.json())
      .then((data) => {
        const sorted = (data.productos || []).sort(
          (a: Producto, b: Producto) =>
            new Date(b.creado_en).getTime() - new Date(a.creado_en).getTime()
        );
        setProductos(sorted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function handleImgError(id: number) {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  }

  return (
    <main className="max-w-[1400px] mx-auto w-full px-5 md:px-12 py-10">
      <header className="mb-12">
        <span className="pill-badge px-4 py-1.5 font-label-caps text-label-lg inline-block mb-4 border border-primary-container/30">
          LO MÁS RECIENTE
        </span>
        <h1 className="font-headline-md text-headline-md md:text-headline-lg text-on-surface mb-3">
          Novedades
        </h1>
        <p className="font-body-lg text-title-md text-on-surface-variant">
          Descubre lo último en equipamiento y accesorios para motociclistas.
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-surface-container rounded-xl overflow-hidden animate-pulse">
              <div className="h-44 bg-surface-container-highest"></div>
              <div className="p-4 space-y-3">
                <div className="h-3 bg-surface-container-highest rounded w-1/3"></div>
                <div className="h-4 bg-surface-container-highest rounded w-2/3"></div>
                <div className="h-5 bg-surface-container-highest rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : productos.length === 0 ? (
        <div className="text-center py-16 glass-panel rounded-xl">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 block">inventory_2</span>
          <p className="text-on-surface-variant font-body-lg text-title-sm">
            Próximamente tendremos novedades para ti
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {productos.map((p) => (
            <div
              key={p.id}
              className="bg-surface-container rounded-xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-all duration-300 shadow-elevation-1 hover:shadow-elevation-3"
            >
              <Link
                href={`/productos/${p.slug}`}
                className="relative h-44 bg-white/5 flex items-center justify-center block overflow-hidden"
              >
                {p.imagen_principal && !imgErrors[p.id] ? (
                  <img
                    alt={p.nombre}
                    className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                    src={p.imagen_principal}
                    onError={() => handleImgError(p.id)}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-5xl">image</span>
                    <span className="font-body-sm text-body-sm">Sin imagen</span>
                  </div>
                )}
                <span
                  className={`absolute top-2 left-2 font-label-sm text-label-sm px-2.5 py-1 rounded-full ${
                    p.stock > 0
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-red-500/20 text-red-400 border border-red-500/30"
                  }`}
                >
                  {p.stock > 0 ? "En Stock" : "Agotado"}
                </span>
                <span className="absolute top-2 right-2 pill-badge px-2 py-0.5 font-label-sm text-label-xs font-bold">
                  NUEVO
                </span>
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                {p.marca && (
                  <p className="font-label-caps text-label-xs text-primary-container mb-1 uppercase tracking-wider">
                    {p.marca.nombre}
                  </p>
                )}
                <h4 className="font-body-md text-title-sm text-on-surface mb-2 leading-tight line-clamp-2">
                  {p.nombre}
                </h4>
                {p.descripcion_corta && (
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-3 line-clamp-2">
                    {p.descripcion_corta}
                  </p>
                )}
                <div className="mt-auto flex gap-2 items-center justify-between">
                  <span className="font-headline-sm text-body-lg text-primary-container">
                    ${p.precio_descuento ? Number(p.precio_descuento).toLocaleString() : Number(p.precio).toLocaleString()} COP
                  </span>
                  <button
                    onClick={() =>
                      addItem({
                        productoId: p.id,
                        nombre: p.nombre,
                        slug: p.slug,
                        precio: Number(p.precio_descuento || p.precio),
                        imagen_principal: p.imagen_principal,
                        stock: p.stock,
                      })
                    }
                    className="bg-surface-container-highest hover:bg-primary-container text-on-surface hover:text-white p-2 rounded-lg transition-colors"
                    disabled={p.stock <= 0}
                  >
                    <span className="material-symbols-outlined text-xl">shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
