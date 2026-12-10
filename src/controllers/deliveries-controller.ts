/**
 * deliveries-controller.ts
 * Controller de entregas. Por enquanto só tem um esqueleto da criação,
 * usado para testar a rota protegida (autenticação + perfil "sale").
 * Os imports do Zod e do Prisma já estão aqui para a implementação real.
 */
import { Request, Response } from 'express';
import { z } from 'zod';

import { prisma } from '@/database/prisma';

class DeliveriesController {
    // POST /deliveries → cria uma entrega (só vendedores; ainda não implementado)
    async create(req: Request, res: Response) {
        const bodySchema = z.object({
            user_id: z.string().uuid(),
            destination: z.string(),
        });
        const { user_id, destination } = bodySchema.parse(req.body ?? {});

        await prisma.delivery.create({
            data: {
                userId: user_id,
                destination,
            },
        });
        return res.status(201).json();
    }

    async index(req: Request, res: Response) {
        const deliveries = await prisma.delivery.findMany({
            include: {
                user: {
                    select: { name: true, email: true },
                },
            },
        });

        return res.json(deliveries);
    }
}

export { DeliveriesController };
