import { UserRole } from "./index";

// extiende los tipos de NextAuth para incluir la informacion de usuario
declare module "next-auth" {
  interface User {
    id: string;
    role: UserRole;
  }

  interface Session {
    user: Omit<User, "password"> & {
      id: string;
      role: UserRole;
    };
  }
}

// extiende los tipos del JWT de NextAuth
declare module "next-auth/jwt" {
  interface JWT extends Omit<User, "password"> {
    id: string;
    role: UserRole;
  }
}
