import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

const API_URL = "http://localhost:3000/aeronaves";

// Hook para acessar o token do contexto
const useToken = () => {
  const context = useContext(AppContext)!;
  return context.token;
};

export const listarAeronaves = async (token?: string) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const cadastrarAeronave = async (aeronave: any, token?: string) => {
  const res = await axios.post(API_URL, aeronave, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const atualizarAeronave = async (aeronave: any, token?: string) => {
  const res = await axios.put(`${API_URL}/${aeronave.codigo}`, aeronave, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const deletarAeronave = async (codigo: string, token?: string) => {
  const res = await axios.delete(`${API_URL}/${codigo}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
