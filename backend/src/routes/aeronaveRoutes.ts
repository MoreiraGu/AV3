import { Router } from "express";
import { AeronaveModel } from "../models/Aeronave";
import { PrismaClient } from "@prisma/client";
import { TipoAeronave } from "../enums/enums";

const prisma = new PrismaClient();
const router = Router();

// Listar todas as aeronaves
router.get("/", async (req, res) => {
  try {
    const aeronaves = await AeronaveModel.carregarTodos();

    // Formatar dataEntrega para o frontend
    const aeronavesFrontend = aeronaves.map(a => ({
      ...a,
      dataEntrega: a.dataEntrega
        ? new Date(a.dataEntrega).toLocaleDateString("pt-BR")
        : undefined,
    }));

    console.log(`[GET /aeronaves] Aeronaves carregadas:`, aeronavesFrontend);
    res.json(aeronavesFrontend);
  } catch (err: any) {
    console.error(`[GET /aeronaves] Erro ao carregar aeronaves:`, err.message);
    res.status(500).json({
      erro: "Erro interno ao carregar aeronaves",
      detalhes: err.message,
    });
  }
});

// Buscar aeronave por código
router.get("/:codigo", async (req, res) => {
  try {
    const { codigo } = req.params;
    console.log(`[GET /aeronaves/${codigo}] Procurando aeronave...`);

    const aeronave = await AeronaveModel.carregarPorCodigo(codigo);

    if (!aeronave) {
      console.warn(`[GET /aeronaves/${codigo}] Aeronave não encontrada`);
      return res.status(404).json({ erro: "Aeronave não encontrada." });
    }

    // Formatar dataEntrega para o frontend
    const aeronaveFrontend = {
      ...aeronave,
      dataEntrega: aeronave.dataEntrega
        ? new Date(aeronave.dataEntrega).toLocaleDateString("pt-BR")
        : undefined,
    };

    console.log(`[GET /aeronaves/${codigo}] Aeronave encontrada:`, aeronaveFrontend);
    res.json(aeronaveFrontend);
  } catch (err: any) {
    console.error(`[GET /aeronaves/:codigo] Erro ao buscar aeronave:`, err.message);
    res.status(500).json({
      erro: "Erro interno ao buscar aeronave",
      detalhes: err.message,
    });
  }
});


// Cadastrar aeronave
router.post("/", async (req, res) => {
  try {
    const { codigo, modelo, tipo, capacidade, alcance, dataEntrega, cliente } = req.body;
    console.log(`[POST /aeronaves] Dados recebidos:`, req.body);

    // Verificar se já existe
    const existe = await AeronaveModel.carregarPorCodigo(codigo);
    if (existe) {
      console.warn(`[POST /aeronaves] Código já existe: ${codigo}`);
      return res.status(400).json({ erro: "Código já existe." });
    }

    // Criar cliente primeiro
    const novoCliente = await prisma.clientes.create({
      data: {
        nome: cliente.nome,
        email: cliente.email,
        telefone: cliente.telefone,
      },
    });

    const tipoEnum =
      tipo === "MILITAR" ? TipoAeronave.MILITAR : TipoAeronave.COMERCIAL;

    const novaAeronave = await AeronaveModel.criar({
      codigo,
      modelo,
      tipo: tipoEnum,
      capacidade,
      alcance,
      dataEntrega: dataEntrega ? new Date(dataEntrega) : undefined,
      clienteId: novoCliente.id,
    });

    console.log(`[POST /aeronaves] Aeronave cadastrada com sucesso:`, novaAeronave);
    res.status(201).json(novaAeronave);

  } catch (err: any) {
    console.error(`[POST /aeronaves] Erro ao cadastrar aeronave:`, err.message);
    res.status(500).json({
      erro: "Erro interno ao cadastrar aeronave",
      detalhes: err.message,
    });
  }
});

export default router;
