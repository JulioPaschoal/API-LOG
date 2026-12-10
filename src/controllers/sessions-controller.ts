/**
 * sessions-controller.ts
 * Controller de sessões: faz o login do usuário e devolve o token JWT
 * junto com os dados do usuário (sem a senha).
 */
import { compare } from 'bcrypt';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

import { authConfig } from '@/configs/auth';
import { prisma } from '@/database/prisma';
import { AppError } from '@/utils/AppError';

class SessionsController {
    // POST /sessions → autentica o usuário (login)
    async create(req: Request, res: Response) {
        // Regras de validação do corpo da requisição
        const bodySchema = z.object({
            email: z.string().email(),
            password: z.string().min(6),
        });

        // Valida os dados; erros do Zod viram status 400 no middleware de erros
        const { email, password } = bodySchema.parse(req.body);

        // Busca o usuário pelo e-mail
        const user = await prisma.user.findFirst({
            where: {
                email,
            },
        });

        // Mesma mensagem para e-mail e senha errados: assim não revelamos
        // se o e-mail existe ou não no sistema
        if (!user) {
            throw new AppError('E-mail ou senha incorretos', 401);
        }

        // Compara a senha digitada com o hash salvo no banco
        const passwordMatch = await compare(password, user.password);
        if (!passwordMatch) {
            throw new AppError('E-mail ou senha incorretos', 401);
        }

        // Gera o token JWT:
        // - payload: o perfil (role), usado depois no controle de acesso
        // - subject (sub): o id do usuário, para saber quem fez a requisição
        // - expiresIn: validade do token (definida no .env)
        const { secret, expiresIn } = authConfig.jwt;
        const token = jwt.sign({ role: user.role ?? 'customer' }, secret, {
            subject: user.id,
            expiresIn,
        });

        // Remove a senha (hash) do objeto antes de devolver na resposta
        const { password: _, ...userWithoutPassword } = user;

        // Devolve o token e, separados no campo "user", os dados do usuário
        return res.json({ token, user: userWithoutPassword });
    }
}

export { SessionsController };
