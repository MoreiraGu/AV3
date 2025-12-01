// src/services/etapaService.ts
import axios from "axios";

const API_URL = "http://localhost:3000/etapas";

// Passar token opcional para todas as chamadas
export const listarEtapas = async (token?: string) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const cadastrarEtapa = async (etapa: any, token?: string) => {
  const res = await axios.post(API_URL, etapa, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const iniciarEtapa = async (nome: string, aeronaveCodigo: string, token?: string) => {
  const res = await axios.patch(
    `${API_URL}/iniciar/${encodeURIComponent(nome)}/${encodeURIComponent(aeronaveCodigo)}`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const finalizarEtapa = async (nome: string, aeronaveCodigo: string, token?: string) => {
  const res = await axios.patch(
    `${API_URL}/finalizar/${encodeURIComponent(nome)}/${encodeURIComponent(aeronaveCodigo)}`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const associarFuncionario = async (nome: string, funcionarioId: string, token?: string) => {
  const res = await axios.patch(
    `${API_URL}/associarFuncionario/${encodeURIComponent(nome)}`,
    { funcionarioId },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
