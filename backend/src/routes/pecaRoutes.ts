// src/routes/pecaRoutes.ts

import { Router } from "express";
import { Peca } from "../models/Peca";
import { TipoPeca, StatusPeca } from "../enums/enums";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// GET /pecas -> listar todas as peças
router.get("/", async (req, res) => {
  try {
    const pecas = await Peca.carregarTodos();
    res.json(pecas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao carregar peças." });
  }
});

// GET /pecas/buscar?nome=...&aeronaveCodigo=...
router.get("/buscar", async (req, res) => {
  const { nome, aeronaveCodigo } = req.query;

  const pecas = await Peca.carregarTodos();

  let resultado = pecas;

  if (nome) {
    resultado = resultado.filter(p => p.nome === nome);
  }

  if (aeronaveCodigo) {
    resultado = resultado.filter(p => p.aeronaveCodigo === aeronaveCodigo);
  }

  res.json(resultado);
});

// POST /pecas -> cadastrar nova peça
router.post("/", async (req, res) => {
  const { nome, tipo, fornecedor, status, aeronaveCodigo } = req.body;

  if (!nome || !tipo || !fornecedor || !status) {
    return res.status(400).json({ erro: "Campos obrigatórios faltando." });
  }

  // Verifica se existe (agora no banco)
  const existente = await prisma.pecas.findFirst({
    where: {
      nome,
      aeronaveCodigo: aeronaveCodigo ?? null,
    },
  });

  if (existente) {
    return res.status(400).json({ erro: "Peça já existe para essa aeronave." });
  }

  const peca = new Peca(
    nome,
    tipo as TipoPeca,
    fornecedor,
    status as StatusPeca,
    aeronaveCodigo
  );

  await peca.salvar();

  res.status(201).json({ mensagem: "Peça criada com sucesso.", peca });
});

// PATCH /pecas/status -> atualizar status de uma peça
router.patch("/status", async (req, res) => {
  const { nome, aeronaveCodigo, novoStatus } = req.body;

  const existente = await prisma.pecas.findFirst({
    where: {
      nome,
      aeronaveCodigo: aeronaveCodigo ?? null,
    },
  });

  if (!existente)
    return res.status(404).json({ erro: "Peça não encontrada." });

  // Atualiza direto no banco e pega o objeto atualizado
  const pecaAtualizada = await prisma.pecas.update({
    where: {
      id: existente.id, // chave primária
    },
    data: {
      status: novoStatus,
    },
  });

  res.json({ mensagem: "Status atualizado.", peca: pecaAtualizada });
});


// GET /pecas/aeronave/:codigo -> listar peças de uma aeronave
router.get("/aeronave/:codigo", async (req, res) => {
  const codigo = req.params.codigo;
  const pecas = await Peca.carregarPorAeronave(codigo);
  res.json(pecas);
});

export default router;
