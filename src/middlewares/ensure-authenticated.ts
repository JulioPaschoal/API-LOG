/**
 * ensure-authenticated.ts
 * Middleware que protege rotas: só deixa a requisição seguir se ela
 * trouxer um token JWT válido no cabeçalho Authorization.
 * Quando o token é válido, guarda o id e o perfil do usuário em req.user.
 */
import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { authConfig } from '@/configs/auth';
import { AppError } from '@/utils/AppError';

// Formato dos dados que colocamos no token no login (sessions-controller)
interface TokenPayload {
    role: string; // perfil do usuário: "customer" ou "sale"
    sub: string; // subject: o id do usuário
}

function ensureAuthenticated(req: Request, res: Response, next: NextFunction) {
    // O cabeçalho chega no formato: "Bearer <token>"
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        throw new AppError('Token não informado', 401);
    }

    // Separa "Bearer" do token e fica só com o token
    const [, token] = authHeader.split(' ');

    if (!token) {
        throw new AppError('Token não informado', 401);
    }

    try {
        // Confere a assinatura e a validade; lança erro se o token for
        // falso, alterado ou expirado
        const { role, sub: user_id } = jwt.verify(
            token,
            authConfig.jwt.secret,
        ) as TokenPayload;

        // Deixa os dados do usuário disponíveis para os próximos handlers
        req.user = {
            id: user_id,
            role,
        };

        return next();
    } catch {
        throw new AppError('Token inválido', 401);
    }
}

export { ensureAuthenticated };
