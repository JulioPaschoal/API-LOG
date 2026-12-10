/**
 * sessions-routes.ts
 * Rotas de sessões/login (prefixo /sessions definido em routes/index.ts).
 */
import { Router } from 'express';

import { SessionsController } from '@/controllers/sessions-controller';

const sessionsRoutes = Router();
const sessionsController = new SessionsController();

// POST /sessions → faz login e devolve o token JWT
sessionsRoutes.post('/', sessionsController.create);

export { sessionsRoutes };
