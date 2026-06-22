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
  marca: { nombre: string } | null;
  categoria: { nombre: string; slug: string } | null;
}

export default function ProductosPage() {
  const addItem = useCarritoStore((s) => s.addItem);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [buscar, setBuscar] = useState("");
  const [orden, setOrden] = useState("");
  const [total, setTotal] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  useEffect(() => {
    fetchProductos();
  }, [buscar, orden]);

  async function fetchProductos() {
    setLoading(true);
    const params = new URLSearchParams();
    if (buscar) params.set("buscar", buscar);
    if (orden) params.set("orden", orden);
    params.set("limite", "50");

    const res = await fetch(`/api/productos?${params}`);
    const data = await res.json();
    setProductos(data.productos || []);
    setTotal(data.total || 0);
    setLoading(false);
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setBuscar(formData.get("search") as string);
  }

  function handleImgError(id: number) {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  }

  return (
    <main className="max-w-[1400px] mx-auto w-full px-5 md:px-12 py-10">
      <h1 className="font-headline-md text-headline-sm md:text-headline-md text-on-surface mb-8">
        Tienda de Accesorios
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-72 flex-shrink-0">
          <div className="glass-panel p-6 rounded-xl sticky top-24">
            <h3 className="font-headline-md text-title-lg text-on-surface mb-6">Filtros</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-label-lg text-label-lg uppercase text-on-surface-variant mb-3">Buscar</h4>
                <form onSubmit={handleSearch} className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                  <input name="search" className="w-full bg-surface-container-highest border border-[#444444] text-on-surface rounded-lg pl-10 pr-12 py-3 focus:border-primary-container focus:ring-0 transition duration-200 font-body-lg text-body-lg" placeholder="Buscar accesorios..." type="text" defaultValue={buscar} />
                  <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary-container text-white rounded-lg px-3 py-1.5 hover:opacity-80 transition">
                    <span className="material-symbols-outlined text-lg">search</span>
                  </button>
                </form>
              </div>
              <div>
                <h4 className="font-label-lg text-label-lg uppercase text-on-surface-variant mb-3">Ordenar por</h4>
                <select
                  className="w-full bg-surface-container-highest border border-[#444444] text-on-surface rounded-lg focus:border-primary-container focus:ring-0 py-3 px-4 transition duration-200 font-body-lg text-body-lg"
                  value={orden}
                  onChange={(e) => setOrden(e.target.value)}
                >
                  <option value="">Recomendados</option>
                  <option value="precio_asc">Precio: Menor a Mayor</option>
                  <option value="precio_desc">Precio: Mayor a Menor</option>
                </select>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-grow">
          <div className="flex justify-between items-center glass-panel p-3 rounded-xl mb-4">
            <span className="text-on-surface-variant font-body-lg text-body-lg">
              {total} producto{total !== 1 ? "s" : ""} encontrado{total !== 1 ? "s" : ""}
            </span>
          </div>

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
              <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 block">search_off</span>
              <p className="text-on-surface-variant font-body-lg text-title-sm mb-3">No se encontraron productos</p>
              <button onClick={() => { setBuscar(""); setOrden(""); }} className="mt-3 btn-primary px-6 py-2 font-button text-label-sm rounded-lg">
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {productos.map((p) => (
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
                    <span className={`absolute top-2 left-2 font-label-sm text-label-sm px-2.5 py-1 rounded-full ${p.stock > 0 ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                      {p.stock > 0 ? 'En Stock' : 'Agotado'}
                    </span>
                    {p.destacado && (
                      <span className="absolute top-2 right-2 pill-badge px-2 py-0.5 font-label-sm text-label-xs font-bold">DESTACADO</span>
                    )}
                  </Link>
                  <div className="p-4 flex flex-col flex-grow">
                    {p.marca && (
                      <p className="font-label-caps text-label-xs text-primary-container mb-1 uppercase tracking-wider">{p.marca.nombre}</p>
                    )}
                    <h4 className="font-body-md text-title-sm text-on-surface mb-2 leading-tight line-clamp-2">{p.nombre}</h4>
                    <div className="font-headline-sm text-body-lg text-primary-container mb-3">
                      ${p.precio_descuento ? Number(p.precio_descuento).toLocaleString() : Number(p.precio).toLocaleString()} COP
                      {p.precio_descuento && (
                        <span className="text-body-sm text-on-surface-variant line-through ml-1">${Number(p.precio).toLocaleString()}</span>
                      )}
                    </div>
                    <div className="mt-auto flex gap-2">
                      <Link href={`/productos/${p.slug}`} className="flex-1 btn-primary font-button text-label-sm py-2 rounded-lg uppercase tracking-wider text-center">
                        Ver Detalles
                      </Link>
                      <button
                        onClick={() => addItem({ productoId: p.id, nombre: p.nombre, slug: p.slug, precio: Number(p.precio_descuento || p.precio), imagen_principal: p.imagen_principal, stock: p.stock })}
                        className="bg-surface-container-highest hover:bg-primary-container text-on-surface hover:text-white px-3 py-2 rounded-lg transition-colors"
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
        </section>
      </div>
    </main>
  );
}
