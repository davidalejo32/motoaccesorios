"use client";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Pedido {
  id: number;
  estado: string;
  total: number;
  creado_en: string;
  items: { cantidad: number; producto: { nombre: string } }[];
}

export default function PerfilPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loadingPedidos, setLoadingPedidos] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (session) {
      fetchPedidos();
    }
  }, [session, status]);

  async function fetchPedidos() {
    try {
      const res = await fetch("/api/pedidos");
      if (res.ok) {
        const data = await res.json();
        setPedidos(data.pedidos || []);
      }
    } catch {
      // Silently fail
    }
    setLoadingPedidos(false);
  }

  if (status === "loading") {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-on-surface-variant">Cargando...</div>
      </div>
    );
  }

  if (!session) return null;

  const user = session?.user;
  if (!user) return null;
  const estadoColors: Record<string, string> = {
    PENDIENTE: "bg-yellow-500/20 text-yellow-400",
    CONFIRMADO: "bg-blue-500/20 text-blue-400",
    ENVIADO: "bg-purple-500/20 text-purple-400",
    ENTREGADO: "bg-primary-container/10 text-primary-container",
    CANCELADO: "bg-error-container/20 text-error",
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <nav className="bg-surface-container h-full w-64 fixed left-0 top-0 shadow-md flex flex-col py-8 px-4 gap-2 z-40 hidden md:flex border-r border-outline-variant/30">
        <div className="mb-8 px-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-white font-bold text-lg">
              {user.name?.charAt(0) || "U"}
            </div>
            <div>
              <h2 className="font-headline-md text-headline-md text-primary tracking-tight">Cuenta de Piloto</h2>
              <span className="font-label-caps text-label-caps text-primary-container">{user.email}</span>
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <a className="flex items-center gap-3 bg-primary-container text-on-primary rounded-lg px-4 py-3 shadow-glow font-button text-button transition-all duration-200 ease-in-out" href="#">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
            Información Personal
          </a>
          <a className="flex items-center gap-3 text-on-surface-variant hover:text-on-surface px-4 py-3 font-button text-button hover:bg-secondary-container transition-colors duration-200 rounded-lg" href="#">
            <span className="material-symbols-outlined">package_2</span>
            Pedidos
          </a>
        </div>
        <div className="mt-auto px-4">
          <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full flex items-center justify-center gap-2 text-primary-container hover:text-primary transition-colors font-button text-button py-3 border border-outline-variant rounded-lg hover:border-primary-container">
            <span className="material-symbols-outlined">logout</span>
            Cerrar Sesión
          </button>
        </div>
      </nav>

      <main className="flex-1 md:ml-64 overflow-y-auto bg-background">
        <header className="md:hidden flex items-center justify-between p-4 bg-surface-container border-b border-outline-variant/30 sticky top-0 z-30">
          <h1 className="font-headline-md text-headline-md text-primary">Cuenta de Piloto</h1>
          <button className="text-on-surface p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </header>
        <div className="p-5 md:p-16 max-w-[1280px] mx-auto space-y-12">
          <div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2">Perfil Personal</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Gestiona tus especificaciones técnicas y puntos de entrega seguros.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-panel rounded-xl p-8 relative overflow-hidden group">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl group-hover:bg-primary-container/10 transition-colors duration-500"></div>
              <div className="flex justify-between items-start mb-8 relative z-10">
                <h2 className="font-headline-md text-headline-md text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-container">badge</span>
                  Datos Principales
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-1">
                  <span className="font-label-caps text-label-caps text-on-surface-variant block">Nombre Completo</span>
                  <p className="font-body-lg text-body-lg text-on-surface">{user.name || "Sin nombre"}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-label-caps text-label-caps text-on-surface-variant block">Correo Principal</span>
                  <p className="font-body-lg text-body-lg text-on-surface">{user.email}</p>
                </div>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-8 flex flex-col justify-center">
              <div className="space-y-8">
                <div className="border-l-2 border-primary-container pl-4">
                  <span className="font-label-caps text-label-caps text-on-surface-variant block mb-1">Rol</span>
                  <p className="font-headline-md text-headline-md text-on-surface">{(user as Record<string, unknown>).rol === "ADMINISTRADOR" ? "Administrador" : "Comprador"}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-6">
              <h2 className="font-headline-md text-headline-md text-on-surface">Pedidos Recientes</h2>
            </div>
            {loadingPedidos ? (
              <div className="space-y-4">
                {[1,2].map((i) => (
                  <div key={i} className="bg-surface-container-low rounded-lg p-6 border border-outline-variant/20 animate-pulse">
                    <div className="h-6 bg-surface-container-highest rounded w-1/3 mb-2"></div>
                    <div className="h-4 bg-surface-container-highest rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : pedidos.length === 0 ? (
              <div className="bg-surface-container-low rounded-lg p-12 border border-outline-variant/20 text-center">
                <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 block">receipt_long</span>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-4">Aún no tienes pedidos</p>
                <Link href="/productos" className="text-primary-container hover:text-primary font-button text-button">
                  Explorar productos
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {pedidos.map((pedido) => (
                  <div key={pedido.id} className="bg-surface-container-low rounded-lg p-6 border border-outline-variant/20 hover:border-outline-variant/50 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-surface-container rounded flex items-center justify-center">
                        <span className="material-symbols-outlined text-on-surface-variant text-3xl">two_wheeler</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-label-caps text-label-caps text-on-surface-variant">PED-{String(pedido.id).padStart(4, "0")}</span>
                          <span className={`${estadoColors[pedido.estado] || 'bg-surface-bright text-on-surface'} px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider`}>
                            {pedido.estado}
                          </span>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface font-bold">
                          {pedido.items.map((i) => i.producto.nombre).join(", ")}
                        </p>
                        <p className="text-sm text-on-surface-variant">
                          {new Date(pedido.creado_en).toLocaleDateString("es-CO")} &bull; {pedido.items.reduce((a, i) => a + i.cantidad, 0)} Artículos
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-headline-md text-headline-md text-on-surface mb-1">${Number(pedido.total).toLocaleString()} COP</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <footer className="mt-20 border-t border-outline-variant/30 py-8 px-5 md:px-16 text-center">
          <p className="font-label-caps text-label-caps text-on-surface-variant">&copy; 2024 MOTOCORE Engineering. High-Performance Interfaces.</p>
        </footer>
      </main>
    </div>
  );
}
