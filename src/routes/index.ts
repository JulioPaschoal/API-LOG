/**
 * routes/index.ts
 * Junta todas as rotas da aplicação em um único router.
 */
import { Router } from "express";
import { usersRoutes } from "./users-routes";

const router = Router();

// Tudo que começar com /users vai para as rotas de usuários
router.use("/users", usersRoutes);

export { router };
