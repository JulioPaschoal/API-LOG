/**
 * routes/index.ts
 * Junta todas as rotas da aplicação em um único router.
 */
import { Router } from "express";
import { usersRoutes } from "./users-routes";
import { sessionsRoutes } from "./sessions-routes";

const router = Router();

// Tudo que começar com /users vai para as rotas de usuários
router.use("/users", usersRoutes);

// Tudo que começar com /sessions vai para as rotas de sessões
router.use("/sessions", sessionsRoutes);

export { router };
