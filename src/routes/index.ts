/**
 * routes/index.ts
 * Junta todas as rotas da aplicação em um único router.
 */
import { Router } from 'express';

import { deliveriesRoutes } from './deliveries-routes';
import { sessionsRoutes } from './sessions-routes';
import { usersRoutes } from './users-routes';

const router = Router();

// Tudo que começar com /users vai para as rotas de usuários
router.use('/users', usersRoutes);

// Tudo que começar com /sessions vai para as rotas de sessões
router.use('/sessions', sessionsRoutes);

// Tudo que começar com /deliveries vai para as rotas de entregas
router.use('/deliveries', deliveriesRoutes);

export { router };
