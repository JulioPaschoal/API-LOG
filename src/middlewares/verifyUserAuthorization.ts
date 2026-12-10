/**
 * verifyUserAuthorization.ts
 * Middleware de autorização por perfil: recebe a lista de perfis
 * permitidos e só deixa a requisição seguir se req.user.role estiver nela.
 * Deve rodar DEPOIS do ensureAuthenticated, que preenche req.user.
 */
import { NextFunction, Request, Response } from 'express';

import { AppError } from '@/utils/AppError';

// Função "fábrica": recebe os perfis permitidos e devolve o middleware
// Ex.: verifyUserAuthorization(["sale"]) → só vendedores passam
function verifyUserAuthorization(role: string[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        // Sem usuário na requisição → não passou pela autenticação
        if (!req.user) {
            throw new AppError('Não autorizado ', 401);
        }

        // Usuário autenticado, mas o perfil dele não está na lista permitida
        if (!role.includes(req.user.role)) {
            throw new AppError('Não autorizado ', 401);
        }

        // Perfil permitido → segue para o próximo middleware/controller
        return next();
    };
}

export { verifyUserAuthorization };
