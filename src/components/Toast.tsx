"use client";
import { useState, useEffect, useCallback } from "react";

interface ToastItem {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

let toastId = 0;
let listeners: ((msg: string, type: "success" | "error" | "info") => void)[] = [];

export function showToast(message: string, type: "success" | "error" | "info" = "success") {
  listeners.forEach((fn) => fn(message, type));
}

function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((message: string, type: "success" | "error" | "info") => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  useEffect(() => {
    listeners.push(addToast);
    return () => {
      listeners = listeners.filter((fn) => fn !== addToast);
    };
  }, [addToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-24 right-6 z-[100] flex flex-col gap-3">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-5 py-3 rounded-lg shadow-elevation-3 border backdrop-blur-md animate-slide-in ${
            t.type === "success"
              ? "bg-green-900/80 border-green-500/30 text-green-300"
              : t.type === "error"
              ? "bg-red-900/80 border-red-500/30 text-red-300"
              : "bg-surface-container/90 border-outline-variant text-on-surface"
          }`}
        >
          <span className="material-symbols-outlined text-xl">
            {t.type === "success" ? "check_circle" : t.type === "error" ? "error" : "info"}
          </span>
          <span className="font-body-md text-body-md">{t.message}</span>
        </div>
      ))}
    </div>
  );
}

export default function Toast() {
  return (
    <>
      <ToastContainer />
      <style>{`
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
