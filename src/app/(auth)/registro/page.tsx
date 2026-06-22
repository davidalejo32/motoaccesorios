"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegistroPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const nombre = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const telefono = formData.get("phone") as string;
    const contrasena = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (contrasena !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      setLoading(false);
      return;
    }

    if (contrasena.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      setLoading(false);
      return;
    }

    const res = await fetch("/api/auth/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, telefono, contrasena }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Error al registrar");
    } else {
      router.push("/login?registered=true");
    }
  }

  return (
    <>
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary-container opacity-5 blur-[120px] pointer-events-none z-0"></div>
      <main className="flex-grow flex items-center justify-center p-5 md:p-16 relative z-10 w-full max-w-[1280px] mx-auto">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary tracking-tighter mb-2">
              MotoAccesorios<br /><span className="text-on-background">Virtual</span>
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Crea tu cuenta de piloto</p>
          </div>
          <div className="glass-panel rounded-xl p-8 md:p-10 shadow-lg">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-error-container/20 border border-error/30 rounded px-4 py-3 text-error text-sm">
                  {error}
                </div>
              )}
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest" htmlFor="fullName">Nombre Completo</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">person</span>
                  <input className="w-full bg-[#333333] border border-[#444444] text-on-surface rounded pl-12 pr-4 py-3 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200 font-body-md text-body-md outline-none" id="fullName" name="fullName" placeholder="Juan Pérez" required type="text" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest" htmlFor="email">Correo Electrónico</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">mail</span>
                  <input className="w-full bg-[#333333] border border-[#444444] text-on-surface rounded pl-12 pr-4 py-3 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200 font-body-md text-body-md outline-none" id="email" name="email" placeholder="piloto@ejemplo.com" required type="email" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest" htmlFor="phone">Teléfono</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">phone</span>
                  <input className="w-full bg-[#333333] border border-[#444444] text-on-surface rounded pl-12 pr-4 py-3 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200 font-body-md text-body-md outline-none" id="phone" name="phone" placeholder="+57 300 000 0000" type="tel" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest" htmlFor="password">Contraseña</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">lock</span>
                  <input className="w-full bg-[#333333] border border-[#444444] text-on-surface rounded pl-12 pr-4 py-3 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200 font-body-md text-body-md outline-none" id="password" name="password" placeholder="••••••••" required type="password" minLength={6} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest" htmlFor="confirmPassword">Confirmar Contraseña</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">lock</span>
                  <input className="w-full bg-[#333333] border border-[#444444] text-on-surface rounded pl-12 pr-4 py-3 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200 font-body-md text-body-md outline-none" id="confirmPassword" name="confirmPassword" placeholder="••••••••" required type="password" minLength={6} />
                </div>
              </div>
              <div className="pt-4">
                <button className="w-full bg-primary-container text-white font-button text-button rounded py-4 px-6 flex items-center justify-center gap-2 hover:bg-[#e65c00] transition-all duration-200 glow-hover disabled:opacity-50" type="submit" disabled={loading}>
                  <span>{loading ? "Registrando..." : "Registrarse"}</span>
                  {!loading && (
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>how_to_reg</span>
                  )}
                </button>
              </div>
            </form>
            <div className="mt-8 text-center border-t border-outline-variant pt-6">
              <p className="font-body-md text-body-md text-on-surface-variant">
                ¿Ya tienes una cuenta?{" "}
                <Link className="text-primary-container hover:text-white transition-colors duration-200 font-bold ml-1" href="/login">
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
