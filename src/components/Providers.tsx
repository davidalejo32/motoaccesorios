"use client";

import { SessionProvider } from "next-auth/react";
import Toast from "@/components/Toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toast />
    </SessionProvider>
  );
}
