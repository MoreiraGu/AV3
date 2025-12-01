import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { SECRET } from "../config";

// Define hierarquia
const hierarquia: Record<string, number> = {
  OPERADOR: 1,
  ENGENHEIRO: 2,
  ADMINISTRADOR: 3
};

// Middleware de autorização
export function authorize(nivelNecessario: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ erro: "Token não fornecido" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ erro: "Token inválido" });
    }

    try {
      const payload: any = jwt.verify(token, SECRET);

      // Verifica se existe nivelPermissao
      if (!payload.nivelPermissao || !hierarquia[payload.nivelPermissao]) {
        return res.status(403).json({ erro: "Acesso negado" });
      }

      // Hierarquia: compara se o usuário tem permissão suficiente
      if (hierarquia[payload.nivelPermissao] < hierarquia[nivelNecessario]) {
        return res.status(403).json({ erro: "Acesso negado" });
      }

      // Armazena info do usuário na requisição
      (req as any).usuario = payload;

      next();
    } catch (err) {
      return res.status(401).json({ erro: "Token inválido ou expirado" });
    }
  };
}
