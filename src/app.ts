/**
 * app.ts
 * Cria e configura a aplicação Express (middlewares e rotas).
 * Não liga o servidor: isso fica no server.ts, o que facilita testar o app isolado.
 */
import express from 'express';

import { errorHandling } from '@/middlewares/erro-handling';
import { router } from '@/routes';

const app = express();

// ─── Middlewares ───────────────────────────────────
// Permite ler o corpo das requisições em JSON (req.body)
app.use(express.json());

// ─── Rotas ─────────────────────────────────────────
app.use(router);

// ─── Tratamento de erros ───────────────────────────
// Fica por último para capturar erros de todas as rotas acima
app.use(errorHandling);

export { app };
