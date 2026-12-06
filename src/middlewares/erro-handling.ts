/**
 * erro-handling.ts
 * Middleware de tratamento de erros: deve ser registrado depois das rotas.
 * No Express 5, erros lançados em rotas async já chegam aqui automaticamente.
 */
import { AppError } from "@/utils/AppError";
import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function errorHandling(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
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
      message: "Validation error",
      issues: error.format(),
    });
  }

  // Qualquer outro erro não tratado
  return res.status(500).json({
    message: error.message,
  });
}
