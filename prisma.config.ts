// Carrega as variáveis do .env antes de ler a configuração
import 'dotenv/config';

import { defineConfig, env } from 'prisma/config';

export default defineConfig({
    // Caminho do schema e da pasta de migrations
    schema: 'prisma/schema.prisma',
    migrations: {
        path: 'prisma/migrations',
    },
    // Usa o engine clássico (binário Rust) do Prisma
    engine: 'classic',
    // URL do banco lida da variável DATABASE_URL
    datasource: {
        url: env('DATABASE_URL'),
    },
});
