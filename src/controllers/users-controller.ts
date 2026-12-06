/**
 * users-controller.ts
 * Controller de usuários: recebe a requisição e devolve a resposta.
 */
import { Request, Response } from "express";

class UsersController {
  // POST /users → cria um usuário (por enquanto só responde 201)
  create(req: Request, res: Response) {
    return res.status(201).json({ message: "ok" });
  }
}

export { UsersController };
