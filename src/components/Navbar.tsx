"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCarritoStore } from "@/lib/store";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

function CartBadge() {
  const itemCount = useCarritoStore((s) => s.getItemCount());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || itemCount === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 bg-primary-container text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
      {itemCount}
    </span>
  );
}

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <nav className="bg-surface/90 backdrop-blur-md flex justify-between items-center w-full px-5 md:px-16 h-20 fixed top-0 z-50 border-b border-outline-variant">
      <div className="flex items-center gap-8">
        <Link className="flex items-center" href="/">
          <span className="font-display-lg text-display-lg-mobile md:text-display-lg font-extrabold text-primary tracking-tighter">
            MOTOCORE
          </span>
        </Link>
        <div className="hidden md:flex gap-6">
          <Link
            className={`transition-all duration-200 font-body-md text-body-md px-2 pb-1 ${isActive("/productos") ? "text-primary font-bold border-b-2 border-primary" : "text-on-surface-variant hover:text-primary"}`}
            href="/productos"
          >
            Tienda
          </Link>
          <Link
            className={`transition-all duration-200 font-body-md text-body-md px-2 pb-1 ${isActive("/novedades") ? "text-primary font-bold border-b-2 border-primary" : "text-on-surface-variant hover:text-primary"}`}
            href="/novedades"
          >
            Novedades
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {session ? (
          <>
            <Link
              href="/perfil"
              className="text-on-surface hover:text-primary transition-colors duration-200 flex items-center gap-2"
            >
              <span className="material-symbols-outlined">account_circle</span>
              <span className="font-body-md text-body-md text-on-surface-variant hidden md:inline">
                {session.user?.name?.split(" ")[0] || session.user?.email?.split("@")[0]}
              </span>
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-on-surface-variant hover:text-error transition-colors duration-200 text-sm font-button hidden md:block"
            >
              Salir
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="text-on-surface hover:text-primary transition-colors duration-200"
          >
            <span className="material-symbols-outlined">account_circle</span>
          </Link>
        )}
        <Link
          href="/carrito"
          className="text-on-surface hover:text-primary transition-colors duration-200 relative"
        >
          <span className="material-symbols-outlined">shopping_cart</span>
          <CartBadge />
        </Link>
      </div>
    </nav>
  );
}
