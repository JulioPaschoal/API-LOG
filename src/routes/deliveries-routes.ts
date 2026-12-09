/**
 * deliveries-routes.ts
 * Rotas de /deliveries. Todas exigem usuário autenticado.
 */
import { Router } from "express";
import { DeliveriesController } from "../controllers/deliveries-controller";
import { ensureAuthenticated } from "../middlewares/ensure-authenticated";

const deliveriesRoutes = Router();
const deliveriesController = new DeliveriesController();

// Aplica o middleware a todas as rotas abaixo: sem token válido → 401
deliveriesRoutes.use(ensureAuthenticated);

// POST /deliveries → cria uma entrega
deliveriesRoutes.post("/", deliveriesController.create);

export { deliveriesRoutes };
