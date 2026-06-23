"use client";
import Link from "next/link";
import { useCarritoStore } from "@/lib/store";
import { useState, useEffect } from "react";

interface Producto {
  id: number;
  nombre: string;
  slug: string;
  descripcion_corta: string | null;
  precio: number;
  imagen_principal: string | null;
  marca: { nombre: string } | null;
}

export default function HomePage() {
  const addItem = useCarritoStore((s) => s.addItem);
  const [featured, setFeatured] = useState<Producto[]>([]);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  useEffect(() => {
    fetch("/api/productos?limite=6&orden=destacado")
      .then((r) => r.json())
      .then((data) => setFeatured(data.productos || []))
      .catch(() => {});
  }, []);

  function handleImgError(id: number) {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  }

  const categories = [
    { name: "Cascos", icon: "sports_motorsports", color: "#ff6600" },
    { name: "Chaquetas", icon: "checkroom", color: "#ffb596" },
    { name: "Guantes", icon: "pan_tool", color: "#c8c6c5" },
    { name: "Botas", icon: "hiking", color: "#aa8a7d" },
    { name: "Intercomunicadores", icon: "bluetooth", color: "#5a4136" },
    { name: "Accesorios", icon: "pedal_bike", color: "#474747" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
          <img alt="Hero Motorcyclist" className="w-full h-full object-cover object-center" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxjj68HHBuGlhGaadTFTdV8DBIfdlwyHKMa6kN-4b7J6AQOKt97obg_KLXf2PQ6OE1nFZMUmlXyr0H4KNFNRQ0BcL_B53QhCPuUin0__D588IVTSryk_C5rkIEfusYpPyoGf73xMm2epnReI6LJb9ZGXlMmQCV61AWx_lYtnhVXJFtY8J-TvmvlSDd0T6FsmoYb6Q3wq0Q2vbBY9WNKHHyPuAx7ZFHcYoj1THxM1sEmogHgL1x-hmiSg0pao-ihexqkh7CeztXb5E" />
        </div>
        <div className="relative z-20 px-5 md:px-16 max-w-[1400px] mx-auto w-full">
          <div className="max-w-2xl">
            <span className="pill-badge px-4 py-1.5 font-label-caps text-label-lg inline-block mb-6 border border-primary-container/30">COLECCIÓN 2026</span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6 leading-tight">
              Pasión por las Dos Ruedas, <br /><span className="text-primary-container">Seguridad para tu Camino</span>
            </h1>
            <p className="font-body-lg text-title-md text-on-surface-variant mb-8 max-w-xl">
              Equipamiento de alto rendimiento diseñado para la máxima protección sin comprometer la adrenalina de la ruta.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/productos" className="btn-primary font-button text-title-sm px-10 py-4 glow-hover flex items-center gap-2 rounded-xl">
                EXPLORAR EQUIPAMIENTO
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </Link>
              <Link href="/productos" className="bg-transparent border-2 border-on-surface text-on-surface font-button text-title-sm px-10 py-4 hover:bg-on-surface hover:text-background transition-colors duration-200 rounded-xl">
                VER MARCAS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-5 md:px-16 max-w-[1400px] mx-auto">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-3">Categorías Técnicas</h2>
            <p className="text-on-surface-variant font-body-lg text-body-lg">Equipamiento de ingeniería de precisión para cada estilo de conducción.</p>
          </div>
          <Link className="text-primary-container font-button text-title-sm hover:underline flex items-center gap-1" href="/productos">
            Ver Todo <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href="/productos"
              className="glass-panel rounded-2xl p-6 flex flex-col items-center gap-4 hover:-translate-y-2 hover:shadow-elevation-4 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: `${cat.color}20` }}>
                <span className="material-symbols-outlined text-3xl" style={{ color: cat.color }}>{cat.icon}</span>
              </div>
              <span className="font-body-lg text-title-sm text-on-surface text-center group-hover:text-primary-container transition-colors">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-5 md:px-16 max-w-[1400px] mx-auto border-t border-surface-container-highest">
        <h2 className="font-headline-md text-headline-md text-on-surface mb-8 text-center">Productos Destacados</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((p) => (
            <div key={p.id} className="bg-surface-container rounded-xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-all duration-300 shadow-elevation-1 hover:shadow-elevation-3">
              <Link href={`/productos/${p.slug}`} className="relative h-44 bg-white/5 flex items-center justify-center block overflow-hidden">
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
              </Link>
              <div className="p-4">
                {p.marca && (
                  <p className="font-label-caps text-label-xs text-primary-container mb-1 uppercase tracking-wider">{p.marca.nombre}</p>
                )}
                <h3 className="font-body-md text-title-sm text-on-surface mb-2 leading-tight line-clamp-2">{p.nombre}</h3>
                <div className="flex justify-between items-center">
                  <p className="font-headline-sm text-body-lg text-primary-container">${Number(p.precio).toLocaleString()} COP</p>
                  <button
                    onClick={() => addItem({ productoId: p.id, nombre: p.nombre, slug: p.slug, precio: Number(p.precio), imagen_principal: p.imagen_principal, stock: 10 })}
                    className="bg-surface-container-highest hover:bg-primary-container text-on-surface hover:text-white p-2 rounded-lg transition-colors"
                  >
                    <span className="material-symbols-outlined text-xl">shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promo */}
      <section className="py-20 px-5 md:px-16 max-w-[1400px] mx-auto">
        <div className="relative w-full rounded-2xl overflow-hidden bg-surface-container-high border border-outline-variant flex flex-col md:flex-row items-center">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ff6600 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
          <div className="p-10 md:p-16 flex-1 relative z-10">
            <span className="text-primary-container font-label-caps text-label-lg tracking-[0.2em] mb-4 block">OFERTA POR TIEMPO LIMITADO</span>
            <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-4 leading-tight">Mejora tu Equipamiento</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-md">
              Obtén un 20% de descuento en todas las chaquetas y pantalones protectores al comprar cualquier casco integral.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/productos" className="btn-primary font-button text-title-sm px-8 py-3.5 glow-hover rounded-xl">
                RECLAMAR OFERTA
              </Link>
              <p className="font-label-caps text-label-sm text-on-surface-variant">USA EL CÓDIGO: RIDE2025</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
