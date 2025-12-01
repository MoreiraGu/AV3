// src/services/testeService.ts
import axios from "axios";

const API_URL = "http://localhost:3000/testes";

// ===== LISTAR TODOS OS TESTES =====
export const listarTestes = async (token: string) => {
  try {
    const res = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err: any) {
    console.error("Erro ao listar testes:", err.response?.data || err.message);
    throw err;
  }
};

// ===== LISTAR TESTES POR AERONAVE =====
export const listarTestesPorAeronave = async (codigo: string, token: string) => {
  try {
    const res = await axios.get(`${API_URL}/aeronave/${codigo}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err: any) {
    console.error("Erro ao listar testes por aeronave:", err.response?.data || err.message);
    throw err;
  }
};

// ===== CADASTRAR TESTE =====
export const cadastrarTeste = async (
  teste: { tipo: string; resultado: string; aeronaveCodigo: string },
  token: string
) => {
  try {
    const res = await axios.post(API_URL, teste, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    });
    return res.data;
  } catch (err: any) {
    console.error("Erro ao cadastrar teste:", err.response?.data || err.message);
    throw err;
  }
};
