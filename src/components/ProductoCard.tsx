import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

interface ProductoCardProps {
  producto: {
    id: number;
    nombre: string;
    slug: string;
    precio: number | { toNumber(): number };
    precio_descuento?: number | { toNumber(): number } | null;
    imagen_principal?: string | null;
    marca?: { nombre: string } | null;
    stock: number;
    destacado?: boolean;
  };
}

export default function ProductoCard({ producto }: ProductoCardProps) {
  const precioNum =
    typeof producto.precio === "number"
      ? producto.precio
      : Number(producto.precio);
  const precioDescNum = producto.precio_descuento
    ? typeof producto.precio_descuento === "number"
      ? producto.precio_descuento
      : Number(producto.precio_descuento)
    : null;

  const tieneDescuento = precioDescNum && precioDescNum < precioNum;

  return (
    <div className="group bg-surface-container-low rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-glow">
      {/* Imagen */}
      <Link
        href={`/productos/${producto.slug}`}
        className="block relative aspect-square overflow-hidden"
      >
        {producto.imagen_principal ? (
          <img
            src={producto.imagen_principal}
            alt={producto.nombre}
            className="w-full h-full object-cover mix-blend-screen group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-outline-variant">
              image
            </span>
          </div>
        )}

        {/* Badge stock */}
        <div className="absolute top-3 left-3">
          {producto.stock > 0 ? (
            <span className="bg-primary-container/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              En Stock
            </span>
          ) : (
            <span className="bg-error/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              Agotado
            </span>
          )}
        </div>

        {/* Overlay agregar al carrito */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <button className="bg-primary-container text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-full hover:bg-primary transition-colors">
            Agregar al Carrito
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 space-y-2">
        {producto.marca && (
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
            {producto.marca.nombre}
          </p>
        )}
        <Link href={`/productos/${producto.slug}`}>
          <h3 className="text-sm font-medium text-on-surface leading-snug line-clamp-2 hover:text-primary transition-colors">
            {producto.nombre}
          </h3>
        </Link>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="material-symbols-outlined text-primary-container text-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`text-lg font-display font-extrabold ${
              tieneDescuento ? "text-primary-container" : "text-on-surface"
            }`}
          >
            {formatCurrency(
              tieneDescuento ? precioDescNum! : precioNum
            )}
          </span>
          {tieneDescuento && (
            <span className="text-sm text-on-surface-variant line-through">
              {formatCurrency(precioNum)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
