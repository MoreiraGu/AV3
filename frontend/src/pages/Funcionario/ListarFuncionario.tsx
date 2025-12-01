import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { listarFuncionarios } from "../../services/funcionarioService";
import { AppContext, Funcionario } from "../../context/AppContext"; 
import "../../styles/funcionario.css";

export default function ListarFuncionario() {
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const navigate = useNavigate();
  const { token } = useContext(AppContext)!; // pega o token do contexto

  useEffect(() => {
    if (!token) {
      alert("Token não encontrado. Faça login novamente.");
      navigate("/login");
      return;
    }

    listarFuncionarios(token)
      .then(setFuncionarios)
      .catch(err => {
        console.error("Erro ao carregar funcionários:", err);
        alert("Erro ao carregar funcionários");
      });
  }, [token, navigate]);

  return (
    <div className="funcionario-container">
      <h1>Lista de Funcionários</h1>

      {funcionarios.length === 0 ? (
        <p>Nenhum funcionário cadastrado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Telefone</th>
              <th>Endereço</th>
              <th>Usuário</th>
              <th>Nível de Permissão</th>
            </tr>
          </thead>
          <tbody>
            {funcionarios.map((f) => (
              <tr key={f.id}>
                <td>{f.id}</td>
                <td>{f.nome}</td>
                <td>{f.telefone}</td>
                <td>{f.endereco}</td>
                <td>{f.usuario}</td>
                <td>{f.nivelPermissao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="botoes">
        <button onClick={() => navigate("/funcionario")}>Voltar ao Menu</button>
      </div>
    </div>
  );
}
