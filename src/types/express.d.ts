/**
 * express.d.ts
 * Estende o tipo Request do Express para incluir req.user,
 * preenchido pelo middleware ensure-authenticated.
 */
declare namespace Express {
  export interface Request {
    user: {
      id: string; // id do usuário (vem do "sub" do token)
      role: string; // perfil: "customer" ou "sale"
    };
  }
}
