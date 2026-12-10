/**
 * erro-handling.ts
 * Middleware de tratamento de erros: deve ser registrado depois das rotas.
 * No Express 5, erros lançados em rotas async já chegam aqui automaticamente.
 *
 * IMPORTANTE: o Express só reconhece um middleware de erro se ele tiver
 * EXATAMENTE 4 parâmetros (error, req, res, next). Com 3, ele vira um
 * middleware comum e o erro cai no handler padrão do Express.
 * O "_" em _next evita o aviso de variável não usada do ESLint.
 */
import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

import { AppError } from '@/utils/AppError';

export function errorHandling(
    error: unknown,
    req: Request,
    res: Response,
    _next: NextFunction,
) {
    // Erro previsto, lançado por nós com AppError
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            message: error.message,
        });
    }

    // Erro de validação do Zod (dados de entrada inválidos)
    if (error instanceof ZodError) {
        return res.status(400).json({
            message: 'Validation error',
            issues: error.format(),
        });
    }

    // Qualquer outro erro não tratado
    return res.status(500).json({
        message:
            error instanceof Error ? error.message : 'Internal server error',
    });
}
