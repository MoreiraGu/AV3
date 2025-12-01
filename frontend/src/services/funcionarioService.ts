// src/services/funcionarioService.ts
import axios from "axios";

const API_URL = "http://localhost:3000/funcionarios";

// ===== LOGIN (não precisa de token) =====
export const loginFuncionario = async (usuario: string, senha: string) => {
  const res = await axios.post(`${API_URL}/login`, { usuario, senha });
  return res.data;
};

// ===== ROTAS PROTEGIDAS =====
export const listarFuncionarios = async (token?: string) => {
  const res = await axios.get(API_URL, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
  return res.data;
};

export const cadastrarFuncionario = async (funcionario: any, token: string) => {
  const res = await axios.post(API_URL, funcionario, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const atualizarFuncionario = async (funcionario: any, token: string) => {
  const res = await axios.put(`${API_URL}/${funcionario.id}`, funcionario, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const deletarFuncionario = async (id: string, token: string) => {
  const res = await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
