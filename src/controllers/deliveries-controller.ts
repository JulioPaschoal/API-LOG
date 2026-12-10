/**
 * deliveries-controller.ts
 * Controller de entregas. Por enquanto só tem um esqueleto da criação,
 * usado para testar a rota protegida (autenticação + perfil "sale").
 * Os imports do Zod e do Prisma já estão aqui para a implementação real.
 */
import { Request, Response } from 'express';

class DeliveriesController {
    // POST /deliveries → cria uma entrega (só vendedores; ainda não implementado)
    async create(req: Request, res: Response) {
        return res.json({ message: 'ok' });
    }
}

export { DeliveriesController };
