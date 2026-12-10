/**
 * users-controller.ts
 * Controller de usuários: recebe a requisição e devolve a resposta.
 */
import { hash } from 'bcrypt';
import { Request, Response } from 'express';
import { z } from 'zod';

import { prisma } from '@/database/prisma';
import { AppError } from '@/utils/AppError';

class UsersController {
    // POST /users → cadastra um novo usuário
    async create(req: Request, res: Response) {
        // Regras de validação do corpo da requisição
        const bodySchema = z.object({
            name: z
                .string('O nome é obrigatório')
                .trim()
                .min(3, 'O nome deve ter pelo menos 3 caracteres'),
            email: z
                .string('O email é obrigatório')
                .email('O email é inválido'),
            password: z
                .string('A senha é obrigatória')
                .min(6, 'A senha deve ter pelo menos 6 caracteres'),
        });

        // Valida os dados; se algo estiver errado o Zod lança um ZodError,
        // que é tratado pelo middleware de erros (status 400)
        const { name, email, password } = bodySchema.parse(req.body ?? {});

        // Impede cadastrar dois usuários com o mesmo e-mail
        const userWithSameEmail = await prisma.user.findFirst({
            where: { email },
        });

        if (userWithSameEmail) {
            throw new AppError('Email já cadastrado', 400);
        }

        // Nunca salvar a senha pura: gera o hash (8 = custo/rodadas do bcrypt)
        const hashedPassword = await hash(password, 8);

        // Cria o usuário no banco
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        });

        // Remove a senha (hash) do objeto antes de devolver na resposta
        const { password: _, ...userWithoutPassword } = user;

        return res.status(201).json(userWithoutPassword);
    }
}

export { UsersController };
