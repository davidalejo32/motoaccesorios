"use client";
import Link from "next/link";
import { useCarritoStore } from "@/lib/store";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { showToast } from "@/components/Toast";

export default function CarritoPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCarritoStore();
  const total = getTotal();
  const envio = total > 0 ? 15000 : 0;
  const totalConEnvio = total + envio;

  function handleCheckout() {
    if (!session) {
      router.push("/login");
      return;
    }
    showToast("¡Compra realizada exitosamente! Gracias por tu pedido.", "success");
    clearCart();
    router.push("/perfil");
  }

  if (items.length === 0) {
    return (
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-5 md:px-16 py-12 md:py-20">
        <div className="text-center py-20">
          <span className="material-symbols-outlined text-8xl text-on-surface-variant mb-6 block">shopping_cart</span>
          <h1 className="font-headline-md text-headline-md text-on-surface mb-4">Tu carrito está vacío</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">Explora nuestra tienda y encuentra el equipamiento perfecto para tu moto.</p>
          <Link href="/productos" className="btn-primary font-button text-button px-8 py-4 glow-hover inline-flex items-center gap-2">
            IR A LA TIENDA
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow w-full max-w-[1280px] mx-auto px-5 md:px-16 py-12 md:py-[80px]">
      <header className="mb-12">
        <h1 className="font-headline-md text-headline-md md:font-display-lg md:text-display-lg text-on-surface mb-2">Carrito de Compras</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Revisa tus artículos antes de proceder al pago.</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-surface-container-highest text-on-surface-variant font-label-caps text-label-caps uppercase tracking-widest">
            <div className="col-span-6">Producto</div>
            <div className="col-span-2 text-center">Cantidad</div>
            <div className="col-span-2 text-right">Precio</div>
            <div className="col-span-2 text-right">Subtotal</div>
          </div>

          {items.map((item) => (
            <div key={`${item.productoId}-${item.varianteId}`} className="group relative flex flex-col md:grid md:grid-cols-12 gap-4 items-center bg-[#1d1d1d] p-4 rounded-xl border border-transparent hover:border-surface-container-highest transition-all duration-200">
              <div className="col-span-6 flex items-center gap-6 w-full">
                <div className="w-24 h-24 shrink-0 bg-surface-container-low rounded-lg overflow-hidden border border-surface-container-highest">
                  {item.imagen_principal ? (
                    <img alt={item.nombre} className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-300" src={item.imagen_principal} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant">image</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-md text-body-lg text-on-surface mb-1">{item.nombre}</h3>
                  {item.varianteNombre && (
                    <p className="font-body-md text-on-surface-variant text-sm">{item.varianteNombre}</p>
                  )}
                  <div className="flex md:hidden items-center justify-between mt-4 w-full">
                    <span className="font-display-lg text-body-lg font-bold text-on-surface">${item.precio.toLocaleString()} COP</span>
                    <button onClick={() => removeItem(item.productoId, item.varianteId)} className="text-on-surface-variant hover:text-error transition-colors duration-200">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-span-2 flex justify-center w-full md:w-auto mt-4 md:mt-0">
                <div className="flex items-center bg-surface-container-lowest border border-surface-container-highest rounded-lg px-2 py-1">
                  <button onClick={() => updateQuantity(item.productoId, item.cantidad - 1, item.varianteId)} className="text-on-surface-variant hover:text-primary transition-colors p-1">
                    <span className="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <span className="text-center w-10 text-on-surface font-body-md p-0 m-0">{item.cantidad}</span>
                  <button onClick={() => updateQuantity(item.productoId, item.cantidad + 1, item.varianteId)} className="text-on-surface-variant hover:text-primary transition-colors p-1">
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>

              <div className="hidden md:block col-span-2 text-right">
                <span className="font-body-md text-on-surface-variant">${item.precio.toLocaleString()}</span>
              </div>

              <div className="hidden md:flex col-span-2 items-center justify-end gap-4">
                <span className="font-display-lg text-body-lg font-bold text-on-surface">${(item.precio * item.cantidad).toLocaleString()}</span>
              </div>

              <button onClick={() => removeItem(item.productoId, item.varianteId)} className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 bg-surface-container-high border border-surface-container-highest rounded-full p-2 text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md translate-x-2 group-hover:translate-x-0">
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>close</span>
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4 sticky top-28">
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-6">
            <h2 className="font-headline-md text-headline-md text-on-surface border-b border-surface-container-highest pb-4">Resumen del Pedido</h2>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center text-body-md">
                <span className="text-on-surface-variant">Subtotal ({items.length} artículo{items.length !== 1 ? 's' : ''})</span>
                <span className="text-on-surface font-display-lg text-[16px]">${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-body-md">
                <span className="text-on-surface-variant">Costo de Envío</span>
                <span className="text-on-surface font-display-lg text-[16px]">${envio.toLocaleString()}</span>
              </div>
            </div>
            <div className="border-t border-surface-container-highest pt-4 flex justify-between items-end mt-2">
              <span className="font-headline-md text-body-lg text-on-surface">Total</span>
              <div className="text-right">
                <span className="font-display-lg text-[24px] font-extrabold text-primary-container block leading-none">${totalConEnvio.toLocaleString()}</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">COP</span>
              </div>
            </div>
            <button onClick={handleCheckout} className="w-full bg-primary-container text-white font-button text-button py-4 rounded hover-glow transition-all duration-200 mt-4 flex items-center justify-center gap-2">
              {session ? 'Continuar con la Compra' : 'Iniciar Sesión para Comprar'}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
            <div className="flex items-center justify-center gap-2 text-on-surface-variant mt-2 opacity-70">
              <span className="material-symbols-outlined text-sm">lock</span>
              <span className="font-label-caps text-label-caps">Pago Seguro</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
