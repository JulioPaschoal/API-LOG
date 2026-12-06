/**
 * prisma.ts
 * Instância única do Prisma Client, compartilhada por toda a aplicação.
 */
import { PrismaClient } from "../generated/prisma/client.js";

export const prisma = new PrismaClient({
  // Em desenvolvimento mostra as queries SQL no terminal; em produção, nada
  log: process.env.NODE_ENV === "development" ? ["query"] : [],
});
