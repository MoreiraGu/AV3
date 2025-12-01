import { ReactNode, useContext } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

interface RotaPrivadaProps {
  nivelNecessario: "OPERADOR" | "ENGENHEIRO" | "ADMINISTRADOR";
  children: ReactNode;
}

const hierarquia = {
  "OPERADOR": 1,
  "ENGENHEIRO": 2,
  "ADMINISTRADOR": 3
};

export default function RotaPrivada({ nivelNecessario, children }: RotaPrivadaProps) {
  const { usuarioLogado, token } = useContext(AppContext)!;

  if (!usuarioLogado || !token) {
    return <Navigate to="/" replace />;
  }

  const nivelUsuario = hierarquia[usuarioLogado.nivelPermissao as keyof typeof hierarquia];
  const nivelRequerido = hierarquia[nivelNecessario];

  if (nivelUsuario >= nivelRequerido) {
    return <>{children}</>;
  }

  return <Navigate to="/nao-autorizado" replace />;
}
