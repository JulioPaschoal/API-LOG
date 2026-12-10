/**
 * auth.ts
 * Configurações de autenticação (JWT), lidas das variáveis de ambiente.
 */
import type { SignOptions } from 'jsonwebtoken';

import { env } from '../env/env';

export const authConfig = {
    jwt: {
        // Segredo usado para assinar e verificar os tokens
        secret: env.JWT_SECRET,
        // Validade do token (ex.: "1d"). O cast é necessário porque o jsonwebtoken
        // espera um formato específico ("1d", "15m"...), e o env é só string
        expiresIn: env.JWT_EXPIRES_IN as NonNullable<SignOptions['expiresIn']>,
    },
};
