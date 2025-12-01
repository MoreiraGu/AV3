// src/services/relatorioService.ts
import axios from "axios";

const API_URL = "http://localhost:3000/relatorios";

// ===== GERAR RELATÓRIO =====
export const gerarRelatorio = async (codigoAeronave: string, token: string) => {
  const res = await axios.post(`${API_URL}/gerar`, { codigoAeronave }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// ===== LISTAR RELATÓRIOS =====
export const listarRelatorios = async (token: string) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
