// src/services/pecaService.ts
import axios from "axios";

const API_URL = "http://localhost:3000/pecas";

// ===== LISTAR TODAS AS PEÇAS =====
export const listarPecas = async (token: string) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// ===== CADASTRAR PEÇA =====
export const cadastrarPeca = async (peca: any, token: string) => {
  const res = await axios.post(API_URL, peca, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// ===== ATUALIZAR STATUS DA PEÇA =====
export const atualizarStatusPeca = async (nome: string, aeronaveCodigo: string, novoStatus: string, token: string) => {
  const res = await axios.patch(`${API_URL}/status`, { nome, aeronaveCodigo, novoStatus }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// ===== LISTAR PEÇAS DE UMA AERONAVE =====
export const listarPecasPorAeronave = async (codigo: string, token: string) => {
  const res = await axios.get(`${API_URL}/aeronave/${codigo}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
