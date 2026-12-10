/**
 * deliveries-routes.ts
 * Rotas de /deliveries. Todas exigem usuário autenticado.
 */
import { Router } from 'express';

import { verifyUserAuthorization } from '@/middlewares/verifyUserAuthorization';

import { DeliveriesController } from '../controllers/deliveries-controller';
import { DeliveriesStatusController } from '../controllers/deliveries-status-controller';
import { ensureAuthenticated } from '../middlewares/ensure-authenticated';

const deliveriesRoutes = Router();
const deliveriesController = new DeliveriesController();
const deliveriesStatusController = new DeliveriesStatusController();

// Aplica os middlewares a todas as rotas abaixo, nesta ordem:
// 1. ensureAuthenticated → sem token válido → 401
// 2. verifyUserAuthorization → só usuários com perfil "sale" (vendedor) passam
deliveriesRoutes.use(ensureAuthenticated, verifyUserAuthorization(['sale']));

// POST /deliveries → cria uma entrega
deliveriesRoutes.post('/', deliveriesController.create);
deliveriesRoutes.get('/', deliveriesController.index);

deliveriesRoutes.patch('/:id/status', deliveriesStatusController.update);

export { deliveriesRoutes };
