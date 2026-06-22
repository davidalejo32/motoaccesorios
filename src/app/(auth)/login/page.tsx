"use client";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { showToast } from "@/components/Toast";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const contrasena = formData.get("password") as string;

    const result = await signIn("credentials", {
      email,
      contrasena,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Email o contraseña incorrectos");
    } else {
      showToast("¡Sesión iniciada correctamente!", "success");
      router.push("/");
      router.refresh();
    }
  }

  return (
    <>
      <div className="absolute inset-0 bg-cover bg-center opacity-20 z-0 mix-blend-luminosity" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBbuZvWl55j7mPmcxTn9W5su_j7AiG-8T0gclSfJFUEhGdzUacTUWJVwhZrPihPU_soo3fhr_cws2lB1aVdWSed8j22_tiMFpS20KQBzbvQTGs-n5XjOz70xEgJc3CkwYB1DGWtpS2Byn5zUiDkEmJG8GJoAFVvIEK0ZLLjhMnx8ac1mP84PlNUK98pK55LsU61w2KgzxBIgfcG9wtK-rqlVbpf0uh5hKy-KwQmkCPnLaqqtCZQy2NJ7srizbQqZ6fm4X2aXtkSh7c')" }}></div>
      <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/60 to-background z-0"></div>
      <main className="relative z-10 w-full max-w-md bg-surface-container rounded-xl p-8 md:p-10 shadow-2xl border border-surface-container-highest backdrop-blur-md flex flex-col">
        <div className="flex justify-center mb-10">
          <Link href="/">
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary tracking-tighter">
              MotoAccesorios<br /><span className="text-on-background">Virtual</span>
            </h1>
          </Link>
        </div>
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-error-container/20 border border-error/30 rounded px-4 py-3 text-error text-sm">
              {error}
            </div>
          )}
          <div className="flex flex-col gap-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="email">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">mail</span>
              <input className="w-full bg-surface-variant border border-outline-variant rounded px-4 py-3 pl-12 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200" id="email" name="email" placeholder="rider@example.com" required type="email" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest" htmlFor="password">
              Contraseña
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">lock</span>
              <input className="w-full bg-surface-variant border border-outline-variant rounded px-4 py-3 pl-12 pr-12 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors duration-200" id="password" name="password" placeholder="••••••••" required type="password" />
            </div>
          </div>
          <button className="mt-2 w-full bg-primary-container text-surface font-button text-button rounded px-6 py-4 hover:bg-primary transition-colors duration-200 flex justify-center items-center gap-2 uppercase disabled:opacity-50" type="submit" disabled={loading}>
            <span>{loading ? "Iniciando sesión..." : "Iniciar Sesión"}</span>
            {!loading && (
              <span className="material-symbols-outlined text-surface" style={{ fontVariationSettings: "'wght' 700" }}>arrow_forward</span>
            )}
          </button>
        </form>
        <div className="mt-8 pt-6 border-t border-surface-container-highest flex flex-col gap-4 text-center">
          <div className="text-on-surface-variant font-body-md text-body-md">
            ¿No tienes una cuenta?{" "}
            <Link className="font-button text-button text-primary hover:text-primary-container transition-colors duration-200 ml-1" href="/registro">
              Crear Cuenta
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
