/**
 * users-routes.ts
 * Rotas de usuários (prefixo /users definido em routes/index.ts).
 */
import { Router } from 'express';

import { UsersController } from '../controllers/users-controller';

const usersRoutes = Router();
const usersController = new UsersController();

// POST /users → cria usuário
usersRoutes.post('/', usersController.create);

export { usersRoutes };
