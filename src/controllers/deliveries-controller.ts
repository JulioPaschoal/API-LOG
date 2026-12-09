/**
 * deliveries-controller.ts
 * Controller de entregas. Por enquanto só tem um esqueleto da criação,
 * usado para testar a rota protegida pelo middleware de autenticação.
 */
import { Request, Response } from "express";

class DeliveriesController {
  // POST /deliveries → cria uma entrega (ainda não implementado)
  create(req: Request, res: Response) {
    return res.json({ message: "ok" });
  }
}

export { DeliveriesController };
