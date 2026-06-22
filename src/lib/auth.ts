import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        contrasena: { label: "Contraseña", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.contrasena) return null;

        const usuario = await prisma.usuarios.findUnique({
          where: { email: credentials.email as string },
        });

        if (!usuario) return null;

        const passwordValida = await bcrypt.compare(
          credentials.contrasena as string,
          usuario.contrasena
        );

        if (!passwordValida) return null;

        return {
          id: usuario.id.toString(),
          name: usuario.nombre,
          email: usuario.email,
          image: usuario.avatar,
          rol: usuario.rol,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        token.rol = (user as any).rol;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (session.user as any).rol = token.rol;
      }
      return session;
    },
  },
});
