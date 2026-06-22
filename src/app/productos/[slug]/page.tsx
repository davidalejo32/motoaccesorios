"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useCarritoStore } from "@/lib/store";

interface ProductoDetalle {
  id: number;
  nombre: string;
  slug: string;
  descripcion: string | null;
  descripcion_corta: string | null;
  precio: number;
  precio_descuento: number | null;
  stock: number;
  imagen_principal: string | null;
  destacado: boolean;
  sku: string | null;
  marca: { nombre: string } | null;
  categoria: { nombre: string } | null;
  imagenes: { url: string; alt: string | null; orden: number }[];
  variantes: { id: number; nombre: string; valor: string; stock: number; precio_extra: number | null }[];
  resenas: { calificacion: number; titulo: string | null; comentario: string | null; usuario: { nombre: string } }[];
}

export default function ProductoDetallePage() {
  const params = useParams();
  const slug = params.slug as string;
  const addItem = useCarritoStore((s) => s.addItem);

  const [producto, setProducto] = useState<ProductoDetalle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedVariante, setSelectedVariante] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (slug) fetchProducto();
  }, [slug]);

  async function fetchProducto() {
    setLoading(true);
    const res = await fetch(`/api/productos/${slug}`);
    if (!res.ok) {
      setError("Producto no encontrado");
      setLoading(false);
      return;
    }
    const data = await res.json();
    setProducto(data);
    setLoading(false);
  }

  function handleAddToCart() {
    if (!producto) return;
    const variante = producto.variantes.find(v => v.id === selectedVariante);
    addItem({
      productoId: producto.id,
      nombre: producto.nombre,
      slug: producto.slug,
      precio: Number(variante?.precio_extra ? Number(producto.precio) + Number(variante.precio_extra) : producto.precio_descuento || producto.precio),
      imagen_principal: producto.imagen_principal,
      stock: variante ? variante.stock : producto.stock,
      varianteId: variante?.id || null,
      varianteNombre: variante ? `${variante.nombre}: ${variante.valor}` : undefined,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  if (loading) {
    return (
      <main className="flex-grow pt-12 pb-24 px-5 md:px-16 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
          <div className="lg:col-span-7">
            <div className="w-full aspect-square bg-surface-container-highest rounded-lg"></div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="h-10 bg-surface-container-highest rounded w-3/4"></div>
            <div className="h-8 bg-surface-container-highest rounded w-1/3"></div>
            <div className="h-20 bg-surface-container-highest rounded"></div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !producto) {
    return (
      <main className="flex-grow pt-12 pb-24 px-5 md:px-16 max-w-[1280px] mx-auto w-full text-center">
        <span className="material-symbols-outlined text-8xl text-on-surface-variant mb-4 block">error_outline</span>
        <h2 className="font-headline-md text-headline-md text-on-surface mb-2">{error || "Producto no encontrado"}</h2>
        <Link href="/productos" className="mt-4 inline-block text-primary-container hover:text-primary font-button text-button">
          Volver a la tienda
        </Link>
      </main>
    );
  }

  const allImages = producto.imagenes.length > 0
    ? producto.imagenes.sort((a, b) => a.orden - b.orden)
    : producto.imagen_principal
      ? [{ url: producto.imagen_principal, alt: producto.nombre, orden: 0 }]
      : [];

  const precioFinal = selectedVariante
    ? Number(producto.precio) + Number(producto.variantes.find(v => v.id === selectedVariante)?.precio_extra || 0)
    : Number(producto.precio_descuento || producto.precio);

  const variantesPorNombre = producto.variantes.reduce((acc, v) => {
    if (!acc[v.nombre]) acc[v.nombre] = [];
    acc[v.nombre].push(v);
    return acc;
  }, {} as Record<string, typeof producto.variantes>);

  return (
    <>
      <main className="flex-grow pt-12 pb-24 px-5 md:px-16 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-24">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="w-full aspect-square bg-[#f0f0f0] rounded-lg overflow-hidden relative group flex items-center justify-center p-8">
              {allImages.length > 0 ? (
                <img alt={allImages[selectedImage]?.alt || producto.nombre} className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105" src={allImages[selectedImage]?.url} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-8xl text-on-surface-variant">image</span>
                </div>
              )}
              {producto.destacado && (
                <div className="absolute top-4 left-4 bg-primary-container/10 text-primary-container px-3 py-1 rounded-full font-label-caps text-label-caps border border-primary-container/20 backdrop-blur-sm">
                  NOVEDAD
                </div>
              )}
            </div>
            {allImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {allImages.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`aspect-square bg-[#f0f0f0] rounded-lg overflow-hidden border-2 ${i === selectedImage ? 'border-primary-container' : 'border-transparent hover:border-outline-variant'} transition-all flex items-center justify-center p-1`}>
                    <img className="max-w-full max-h-full object-contain" src={img.url} alt={img.alt || ""} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8 lg:pl-8">
            <div className="flex flex-col gap-2">
              {producto.marca && <p className="font-label-caps text-label-caps text-primary-container">{producto.marca.nombre}</p>}
              <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">{producto.nombre}</h1>
              <div className="font-headline-md text-headline-md text-primary-container mt-2">
                ${precioFinal.toLocaleString()} COP
                {producto.precio_descuento && (
                  <span className="text-sm text-on-surface-variant line-through ml-2">${Number(producto.precio).toLocaleString()}</span>
                )}
              </div>
            </div>

            {(producto.descripcion_corta || producto.descripcion) && (
              <div className="glass-panel rounded-xl p-6">
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  {producto.descripcion_corta || producto.descripcion}
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1d1d1d] p-4 rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">inventory_2</span>
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-on-surface-variant">EXISTENCIAS</span>
                  <span className={`font-body-md text-body-md ${producto.stock > 0 ? 'text-primary' : 'text-error'}`}>
                    {producto.stock > 0 ? `${producto.stock} unidades` : 'Agotado'}
                  </span>
                </div>
              </div>
              {producto.sku && (
                <div className="bg-[#1d1d1d] p-4 rounded-lg flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary-container">qr_code</span>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-surface-variant">SKU</span>
                    <span className="font-body-md text-body-md text-on-surface">{producto.sku}</span>
                  </div>
                </div>
              )}
            </div>

            {Object.entries(variantesPorNombre).map(([nombre, vars]) => (
              <div key={nombre} className="flex flex-col gap-3">
                <span className="font-label-caps text-label-caps text-on-surface-variant">SELECCIONAR {nombre.toUpperCase()}</span>
                <div className="flex gap-3 flex-wrap">
                  {vars.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariante(v.id === selectedVariante ? null : v.id)}
                      className={`px-4 h-12 flex items-center justify-center rounded border ${v.stock <= 0 ? 'opacity-40 cursor-not-allowed' : ''} ${selectedVariante === v.id ? 'border-2 border-primary-container bg-primary-container/10 text-primary-container font-bold' : 'border-outline-variant text-on-surface hover:border-primary-container'}`}
                      disabled={v.stock <= 0}
                    >
                      {v.valor}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex flex-col gap-4 mt-auto">
              <button
                onClick={handleAddToCart}
                disabled={producto.stock <= 0}
                className={`w-full text-[#FFFFFF] font-button text-button h-14 rounded flex items-center justify-center gap-2 glow-hover transition-all duration-200 active:scale-95 disabled:opacity-50 ${added ? 'bg-green-600' : 'bg-[#FF6600]'}`}
              >
                <span className="material-symbols-outlined">{added ? 'check' : 'shopping_cart'}</span>
                {added ? '¡Agregado!' : 'Agregar al Carrito'}
              </button>
            </div>
          </div>
        </div>

        {producto.resenas.length > 0 && (
          <section className="mt-16 border-t border-outline-variant pt-16">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-8">Reseñas ({producto.resenas.length})</h2>
            <div className="space-y-4">
              {producto.resenas.map((r, i) => (
                <div key={i} className="bg-surface-container-low rounded-lg p-6 border border-outline-variant/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex text-primary-container">
                      {[1,2,3,4,5].map((s) => (
                        <span key={s} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: s <= r.calificacion ? "'FILL' 1" : "'FILL' 0" }}>star</span>
                      ))}
                    </div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant">{r.usuario.nombre}</span>
                  </div>
                  {r.titulo && <h4 className="font-body-lg text-body-lg text-on-surface font-bold mb-1">{r.titulo}</h4>}
                  {r.comentario && <p className="font-body-md text-body-md text-on-surface-variant">{r.comentario}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
