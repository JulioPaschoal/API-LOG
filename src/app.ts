/**
 * app.ts
 * Cria e configura a aplicação Express (middlewares e rotas).
 * Não liga o servidor: isso fica no server.ts, o que facilita testar o app isolado.
 */
import express from "express";
import "express-async-errors"; // Permite tratar erros de rotas assíncronas com try/catch
import { errorHandling } from "@/middlewares/erro-handling";

const app = express();

// ─── Middlewares ───────────────────────────────────
app.use(errorHandling);

// Permite ler o corpo das requisições em JSON (req.body)
app.use(express.json());

// ─── Rotas ─────────────────────────────────────────
// (as rotas vão aqui)

export { app };
