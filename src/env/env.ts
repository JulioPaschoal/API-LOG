/**
 * env.ts
 * Valida as variáveis de ambiente com Zod ao iniciar a aplicação.
 * Se faltar alguma, o app nem sobe (melhor falhar cedo do que no meio de uma requisição).
 */
import 'dotenv/config'; // carrega o .env para o process.env

import { z } from 'zod';

// Formato esperado das variáveis de ambiente
export const envSchema = z.object({
    NODE_ENV: z
        .enum(['development', 'test', 'production'])
        .default('production'),
    PORT: z.coerce.number().default(3333), // converte a string do .env em número
    DATABASE_URL: z.string(),
    JWT_SECRET: z.string(),
    JWT_EXPIRES_IN: z.string(),
});

// safeParse não lança erro: devolve { success, data | error }
const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error('Invalid environment variables', _env.error.format());
    throw new Error('Invalid environment variables.');
}

// Variáveis já validadas e tipadas, prontas para importar no projeto
export const env = _env.data;
