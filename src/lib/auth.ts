import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// usuarios simulados (temporal, luego reemplazar por DB)
const mockUsers = [
  {
    id: "1",
    email: "alumno@cervantes.com.ar",
    password: "123456", // las contraseñas tenemos que encriptarlas con bcrypt.
    name: "Alumno de prueba",
    role: "alumno",
  },
  {
    id: "2",
    email: "profesor@cervantes.com.ar",
    password: "123456",
    name: "Profesor de prueba",
    role: "profesor",
  },
  {
    id: "3",
    email: "admin@cervantes.com.ar",
    password: "123456",
    name: "Admin de prueba",
    role: "admin",
  },
];

// configuración de NextAuth
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials", // nombre del proveedor de autenticación
      credentials: {
        email: { label: "Email", type: "email" }, // campo de email en el formulario
        password: { label: "Password", type: "password" }, // campo de contraseña
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Por favor, ingrese correo y contraseña");
        }

        const user = mockUsers.find(
          (user) => user.email === credentials.email.toLowerCase()
        );

        if (!user || user.password !== credentials.password) {
          // reemplazar por bcrypt.compare
          throw new Error("Credenciales incorrectas"); // si el usuario no existe o la contraseña es incorrecta
        }

        // Retorna el usuario autenticado sin la contraseña
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    // callback para manipular el token JWT
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id; // asigna el ID del usuario al token
        token.role = user.role; // asigna el rol al token
        token.id = user.id;
      }
      return token;
    },
    // callback para manipular la sesión antes de enviarla al frontend
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role; // asigna el rol del usuario a la sesión
        session.user.id = token.id; // asigna el ID del usuario a la sesión
      }
      return session;
    },
  },
  pages: {
    signIn: "/login", // pag de inicio de sesión
    error: "/login", // redirige a login en caso de error
  },
  session: {
    strategy: "jwt", // usa JWT para manejar sesiones en lugar de cookies
    maxAge: 60 * 60 * 3, // duración de la sesión en segundos (3 horas)
  },
  secret: process.env.NEXTAUTH_SECRET, // clave secreta para firmar los tokens JWT
};